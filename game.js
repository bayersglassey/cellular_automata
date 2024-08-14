'use strict';


var NOTHING = 0;
var BLACK = rgb(  0,   0,   0);
var DGRE1 = rgb( 80,  80,  80);
var DGRE2 = rgb(120, 120, 120);
var LGRE2 = rgb(180, 180, 180);
var LGRE1 = rgb(200, 200, 200);
var WHITE = rgb(255, 255, 255);


var CELL_VALUE_COLOURS = [
    0,
    rgb(100, 0, 255),
];


function render() {
    populate();
    var ctx = canvas.getContext('2d');
    var image_data = new ImageData(width, height);
    var pixels = new Uint32Array(image_data.data.buffer);
    for (var i = 0; i < size; i++) pixels[i] = CELL_VALUE_COLOURS[cells[i]];
    ctx.putImageData(image_data, 0, 0);
}


window.addEventListener('load', function() {
    var canvas = document.getElementById('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = width * zoom;
    canvas.style.height = height * zoom;
    randomize();
    render();
});
