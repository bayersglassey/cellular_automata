'use strict';


var NOTHING = 0;
var BLACK = rgb(  0,   0,   0);
var DGRE1 = rgb( 80,  80,  80);
var DGRE2 = rgb(120, 120, 120);
var LGRE2 = rgb(180, 180, 180);
var LGRE1 = rgb(200, 200, 200);
var WHITE = rgb(255, 255, 255);


function get_keycode(s) {
    // e.g.
    // 'a' -> 65
    // 'A' -> 65
    // 'B' -> 66
    // ...etc...
    return s.toUpperCase().charCodeAt(0);
}
var KEYCODE_SHIFT = 16;
var KEYCODE_CONTROL = 17;
var KEYCODE_UP = 38;
var KEYCODE_DOWN = 40;
var KEYCODE_LEFT = 37;
var KEYCODE_RIGHT = 39;
var KEYCODE_SPACE = 32;


var CELL_VALUE_COLOURS = [
    0,
    rgb(100, 0, 255),
];


function render() {
    var ctx = canvas.getContext('2d');
    var image_data = new ImageData(width, height);
    var pixels = new Uint32Array(image_data.data.buffer);
    for (var i = 0; i < size; i++) pixels[i] = CELL_VALUE_COLOURS[cells[i]];
    ctx.putImageData(image_data, 0, 0);
}


var instant = false;
var step_delay = 30;
var timeout_handle = null;
function step() {
    if (instant) {
        for (var y = 0; y < height; y++) populate(y);
    } else {
        for (var y = height - 1; y >= 0; y--) populate(y);
    }
    render();
    timeout_handle = setTimeout(step, step_delay);
}


var mouse_x = 0;
var mouse_y = 0;
var mouse_down = false;
function set_mouse(event) {
    mouse_x = Math.floor(event.offsetX / zoom);
    mouse_y = Math.floor(event.offsetY / zoom);
}


var draw_at_top = true;
function mouse_draw() {
    if (!mouse_down) return;
    var x = mouse_x;
    var y = draw_at_top? 0: mouse_y;
    if (mouse_x < 0 || mouse_x >= width) return;
    if (mouse_y < 0 || mouse_y >= height) return;
    var value = key_down[KEYCODE_SHIFT]? 0: 1;
    cells[y * width + x] = value;
    render();
}


// Maps keycodes to true/false
var key_down = {};


window.addEventListener('load', function() {
    var canvas = document.getElementById('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = width * zoom;
    canvas.style.height = height * zoom;
    randomize();
    render();

    window.addEventListener('keydown', function(event) {
        key_down[event.keyCode] = true;
        mouse_draw();
    });
    window.addEventListener('keyup', function(event) {
        key_down[event.keyCode] = false;
        mouse_draw();
    });
    canvas.addEventListener('mousedown', function(event) {
        if (event.button !== 0) return;
        mouse_down = true;
        set_mouse(event);
        mouse_draw();
    });
    window.addEventListener('mouseup', function(event) {
        if (event.button !== 0) return;
        mouse_down = false;
    });
    canvas.addEventListener('mousemove', function(event) {
        set_mouse(event);
        mouse_draw();
    });

    step();
});
