'use strict';

var zoom = 3;
var width = 400;
var height = 300;
var size = width * height;

var cells = new Uint8Array(size);
var cell_values = 2;

var rule_no = 54;


function randomize(prob) {
    if (prob === undefined) prob = .5;
    for (var i = 0; i < width; i++) cells[i] = Math.random() < prob? 1: 0;
}


function apply_rule(rule_no, c0, c1, c2) {
    var n = (c0 << 2) + (c1 << 1) + (c2 << 0);
    return (rule_no & (1 << n))? 1: 0;
}


function calculate_cell(x, y) {
    var i = (y - 1 + height) % height * width;
    var c0 = cells[i + (x - 1 + width) % width];
    var c1 = cells[i + x];
    var c2 = cells[i + (x + 1) % width];
    return apply_rule(rule_no, c0, c1, c2);
}


var apply_randomly = 0;
var ywrap = false;
function populate(y) {
    if (y === 0 && !ywrap) return;
    if (apply_randomly) {
        var n = width * apply_randomly;
        for (var i = 0; i < n; i++) {
            var x = Math.floor(Math.random() * width);
            var value = calculate_cell(x, y);
            cells[y * width + x] = value;
        }
    } else {
        for (var x = 0; x < width; x++) {
            var value = calculate_cell(x, y);
            cells[y * width + x] = value;
        }
    }
}
