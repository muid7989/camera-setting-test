let time;
let frameCountBuffer = 0;
let fps = 0;

const CANVAS_W = 960;
const CANVAS_H = 1280;

const BUTTON_OFFSET = 8;
const BUTTON_W = CANVAS_W/4;
const BUTTON_H = BUTTON_W/2;
const BUTTON_Y = CANVAS_H*2/3;
const BUTTON_M = 24;

const GRID_SIZE = 64;
const GRID_W = 64;

let capture;
let captureImage;
let captureFlag = false;

const CAMERA_SETTING = [
	{text: "w640", value: {width: 640, height: 0, facingMode: "user"}},
	{text: "w720", value: {width: 720, facingMode: "user"}},
	{text: "w960", value: {width: 960, facingMode: "user"}},
	{text: "w1280", value: {width: 1280, facingMode: "user"}}
];
const W_SETTING = [
	0,
	240,
	320,
	480,
	540,
	640,
	720,
	768,
	960,
	1024,
	1280
];
const H_SETTING = [
	0,
	240,
	320,
	480,
	540,
	640,
	720,
	768,
	960,
	1024,
	1280
];
let wSelect, hSelect;

const DEBUG = true;
const DEBUG_VIEW_X = 40;
const DEBUG_VIEW_Y = 20;
const DEBUG_VIEW_H = 20;

function preload() {
}
function getFn() {
	const val = {
		facingMode: "user"
	};
	if (wSelect.value()!=0){
		val.width = +wSelect.value();
	}
	if (hSelect.value()!=0){
		val.height = +hSelect.value();
	}
//		audio: false,
//		video: CAMERA_SETTING[select.value()].value
/*
		video: {
			width: 720,
			height: 1280,
			facingMode: "user"
		}
*/
	console.log(val);
//	capture = createCapture(val);
	capture = createCapture({
		audio: false,
		video: val
	});
	capture.hide();
	captureFlag = true;
}
function startFn() {
}
function setup() {
	createCanvas(CANVAS_W, CANVAS_H);
	time = millis();
	rectMode(CENTER);

	getButton = buttonInit('video', BUTTON_W, BUTTON_H, (CANVAS_W-BUTTON_W)/2, BUTTON_Y+BUTTON_H+BUTTON_M);
	getButton.mousePressed(getFn);
	wSelect = createSelect();
	for (let i=0; i<W_SETTING.length; i++){
		wSelect.option('w:'+W_SETTING[i], W_SETTING[i]);
	}
	wSelect.size(GRID_SIZE*2);
	wSelect.style('font-size', '32px');
	hSelect = createSelect();
	for (let i=0; i<H_SETTING.length; i++){
		hSelect.option('h:'+H_SETTING[i], H_SETTING[i]);
	}
	hSelect.size(GRID_SIZE*2);
	hSelect.style('font-size', '32px');
	textAlign(CENTER,CENTER);
}
function buttonInit(text, w, h, x, y) {
	let button = createButton(text);
	button.size(w,h);
	button.position(x+BUTTON_OFFSET,y+BUTTON_OFFSET);
	button.style('font-size', '48px');
	return button;
}
function draw() {
	background(48);
	let current = millis();
	if ( (current-time)>=1000 ){
		time += 1000;
		fps = frameCount - frameCountBuffer;
		frameCountBuffer = frameCount;
	}
	if (DEBUG){
		stroke(128);
		strokeWeight(1);
		for (let i=0; i<CANVAS_H/GRID_SIZE; i++){
			line(0, i*GRID_SIZE, CANVAS_W, i*GRID_SIZE);
		}
		for (let i=0; i<CANVAS_W/GRID_SIZE; i++){
			line(i*GRID_SIZE, 0, i*GRID_SIZE, CANVAS_H);
		}
	}
	if (captureFlag){
		image(capture, 0, GRID_SIZE*2);
		fill(255);
		noStroke();
		textSize(32);
		text('W:'+capture.width+' H:'+capture.height, CANVAS_W/2, GRID_SIZE);
	}
	fill(255);
	stroke(255);
	textSize(16);
	strokeWeight(1);
	let debugY = DEBUG_VIEW_Y;
	text('fps:'+fps, DEBUG_VIEW_X, debugY);
	debugY += DEBUG_VIEW_H;
}
function touchMoved() {
	return false;
}