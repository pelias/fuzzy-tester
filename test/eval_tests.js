'use strict';

var util = require( 'util' );
var tape = require( 'tape' );
var eval_tests = require( '../lib/eval_tests' );

tape( 'eval_tests() reports non-200 responses as failures', function( t ){
  var url = 'http://localhost/v1/search?text=abc';
  var testSuites = [{
    tests: [{ in: { text: 'abc' }, full_url: url, autocompleteURLs: [] }]
  }];
  var responses = {};
  responses[url] = { statusCode: 504, body: '<html>Gateway Time-out</html>' };

  // capture the expected error report to keep test output clean
  var logged = [];
  var originalError = console.error;
  console.error = function(){ logged.push( util.format.apply( util, arguments ) ); };
  var results;
  try {
    results = eval_tests( testSuites, responses );
  } finally {
    console.error = originalError;
  }

  t.equal( results[0][0].result, 'fail' );
  t.equal( results[0][0].msg, 'Unexpected status code 504' );
  t.ok( logged.join('\n').includes( 'curl "' + url + '"' ) );
  t.end();
});
