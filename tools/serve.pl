#!/usr/bin/perl
# Minimal static file server for local preview of this prototype.
# Usage: perl tools/serve.pl [port] [root]

use strict;
use warnings;
use IO::Socket::INET;
use File::Basename qw(basename);

my $PORT = shift @ARGV || 8177;
my $ROOT = shift @ARGV || '.';

my %TYPES = (
  html  => 'text/html; charset=utf-8',
  htm   => 'text/html; charset=utf-8',
  css   => 'text/css; charset=utf-8',
  js    => 'text/javascript; charset=utf-8',
  json  => 'application/json; charset=utf-8',
  svg   => 'image/svg+xml',
  png   => 'image/png',
  jpg   => 'image/jpeg',
  jpeg  => 'image/jpeg',
  webp  => 'image/webp',
  webmanifest => 'application/manifest+json; charset=utf-8',
  ico   => 'image/x-icon',
  woff2 => 'font/woff2',
  mp3   => 'audio/mpeg',
  m4a   => 'audio/mp4',
);

sub respond {
  my ($client, $code, $type, $body) = @_;
  $body = '' unless defined $body;
  print $client "HTTP/1.1 $code\r\n";
  print $client "Content-Type: $type\r\n";
  print $client "Content-Length: " . length($body) . "\r\n";
  print $client "Cache-Control: no-store\r\n";
  print $client "Access-Control-Allow-Origin: *\r\n";
  print $client "Connection: close\r\n\r\n";
  print $client $body;
  close $client;
}

my $srv = IO::Socket::INET->new(
  LocalAddr => '127.0.0.1',
  LocalPort => $PORT,
  Proto     => 'tcp',
  Listen    => 32,
  ReuseAddr => 1,
) or die "cannot listen on 127.0.0.1:$PORT: $!\n";

$| = 1;
print "serving $ROOT on http://127.0.0.1:$PORT\n";

while (my $client = $srv->accept) {
  my $request = <$client>;
  next unless defined $request;

  my ($method, $url) = $request =~ m{^(\S+)\s+(\S+)};
  while (my $header = <$client>) { last if $header =~ /^\r?\n$/; }

  $method = 'GET' unless defined $method;
  $url = '/' unless defined $url;
  $url =~ s/\?.*$//;
  $url =~ s/%([0-9A-Fa-f]{2})/chr(hex($1))/ge;
  $url =~ s{^/+}{};

  my $path = ($url eq '' || $url =~ m{/$}) ? 'index.html' : $url;

  if ($path =~ /\.\./ || $path =~ m{^/}) {
    respond($client, '403 Forbidden', 'text/plain', 'forbidden');
    next;
  }

  my $file = "$ROOT/$path";
  unless (-f $file) {
    respond($client, '404 Not Found', 'text/plain', "not found: $path");
    next;
  }

  open my $fh, '<:raw', $file or do { respond($client, '500 Internal Server Error', 'text/plain', 'read error'); next; };
  local $/ = undef;
  my $body = <$fh>;
  close $fh;

  my ($ext) = basename($file) =~ /\.([^.]+)$/;
  my $type = $TYPES{lc($ext || '')} || 'application/octet-stream';

  if ($method eq 'HEAD') {
    respond($client, '200 OK', $type, '');
  } else {
    respond($client, '200 OK', $type, $body);
  }
}
