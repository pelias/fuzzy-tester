'use strict';

var tape = require( 'tape' );
var eval_tests = require( '../lib/eval_tests' );

tape( 'eval_tests() reports non-200 responses as failures', function( t ){
  var url = 'http://localhost/v1/search?text=abc';
  var testSuites = [{
    tests: [{ in: { text: 'abc' }, full_url: url, autocompleteURLs: [] }]
  }];
  var responses = {};
  responses[url] = { statusCode: 504, body: '<html>Gateway Time-out</html>' };

  var results = eval_tests( testSuites, responses );

  t.equal( results[0][0].result, 'fail' );
  t.equal( results[0][0].msg, 'Unexpected status code 504' );
  t.end();
});
