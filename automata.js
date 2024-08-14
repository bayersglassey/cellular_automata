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
    if (y <= 0) return 0;
    var i = (y - 1) * width;
    var c0 = cells[i + (x - 1 + width) % width];
    var c1 = cells[i + x];
    var c2 = cells[i + (x + 1) % width];
    return apply_rule(rule_no, c0, c1, c2);
}


function populate() {
    for (var y = 1; y < height; y++) {
        for (var x = 0; x < width; x++) {
            var value = calculate_cell(x, y);
            cells[y * width + x] = value;
        }
    }
}
