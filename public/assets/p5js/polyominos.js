let s, m, w, h;
let grid;
let bg, c, ax, ay, ac, cs;
let polysize;
let clicks;

function setup() {
	createCanvas(windowWidth, windowHeight);
	thecanvas = document.getElementsByTagName("canvas")[0];
	thecanvas.addEventListener("mousedown", processEv, false);
	let config = getURLParams();
	frameRate(24);
	startConfig(config);
	background(bg);
	noStroke();
	noLoop();
}

function draw() {
	background(bg);
	for (let i = 0; i < h; i++){
		for (let j = 0; j < w; j++){
			if (states[i][j] === 1) {
				fill(cs[i][j]);
				rect(4+m+(s+m)*j,4+m+(s+m)*i,s,s,10);
			}
		}
	}
}

function draw() {
	background(bg);
	for (let i = 0; i < h; i++){
		for (let j = 0; j < w; j++){
			if (states[i][j] === 1) {
				fill(cs[i][j]);
				rect(4+m+(s+m)*j,4+m+(s+m)*i,s,s,10);
			}
		}
	}
}

function processEv(){
	ax = floor(mouseX / (s + m));
	ay = floor(mouseY / (s + m));
	activateCube(ax,ay);
	redraw();
	return false;
}

function keyPressed(){
	if (keyCode === UP_ARROW){
		ay = (ay - 1)%h;
		if (ay < 0) {
			ay += h;
		}
		activateCube(ax,ay);
	}
	if (keyCode === DOWN_ARROW){
		ay = (ay + 1)%h;
		activateCube(ax,ay);
	}
	if (keyCode === RIGHT_ARROW){
		ax = (ax + 1)%w;
		activateCube(ax,ay);
	}
	if (keyCode === LEFT_ARROW){
		ax = (ax - 1)%w;
		if (ax < 0) {
			ax += w;
		}
		activateCube(ax,ay);
	}
	if (keyCode === BACKSPACE || keyCode === DELETE) {
		cleanScreen();
		clicks = 0;
	}
	if (key === "s" || key === "S") {
		saveCanvas("eds_polyominos.png");
	}
	redraw();
}

function activateCube(x,y) {
	try {
			states[y][x] = (states[y][x] + 1) % 2;
			if (states[y][x] === 1) {
				checkColor(clicks);
				cs[y][x] = c[ac];
				clicks = (clicks + 1) % polysize;
			} else {
				clicks -= 1;
			}
		} catch (e) {
			print("Click is out of the matrix...");
		}
}

function cleanScreen(){
		for (let i = 0; i < h; i++){
			for (let j = 0; j < w; j++){
				if (states[i][j] === 1) {
					states[i][j] = 0;
				}
			}
		}
}

function checkColor(clicks){
	if (clicks % polysize === 0) {
		ac = (ac + 1) % polysize;
	}
}

function startConfig(config){
	let number = Number(config.polyominos_size);
	if (typeof(number) === "number" && Number.isInteger(number) && number < 9) {
    	polysize = number;
	} else {
    	polysize = 4;
	}
	number = Number(config.grid);
	let grid_size;
	if (typeof(number) === "number" && Number.isInteger(number)) {
    	grid_size = number;
	} else {
    	grid_size = 16;
	}
	let string = config.background;
	bg = color(245,240,222);
	if (typeof(string) === "string"){
		values = string.split(",");
		if (values.length === 3){
			rgb = [Number(values[0]), Number(values[1]), Number(values[2])]
			if (!(isNaN(rgb[0]) || isNaN(rgb[1] || isNaN(rgb[2])))){
				bg = color(rgb[0], rgb[1], rgb[2]);
			}
		} else {
			values = string.split("%2C");
			if (values.length === 3){
				rgb = [Number(values[0]), Number(values[1]), Number(values[2])]
				if (!(isNaN(rgb[0]) || isNaN(rgb[1] || isNaN(rgb[2])))){
					bg = color(rgb[0], rgb[1], rgb[2]);
				}
			}
		}
	}
	let band;
	if (width > height){
		band = width / grid_size;
		w = grid_size;
		m = band * 0.05;
		s = band * 0.94;
		h = floor(height / band);
	} else {
		band = height / grid_size;
		h = grid_size;
		m = band * 0.05;
		s = band * 0.94;
		w = floor(width / band);
	}
	clicks = 0;
	ax = 0;
	ay = 0;
	ac = 0;
	c = [];
	c.push(color(255,178,0));
	c.push(color(220,80,80));
	c.push(color(170,70,150));
	c.push(color(90,80,210));
	c.push(color(70,190,100));
	c.push(color(160,160,160));
	c.push(color(50,120,160));
	c.push(color(200,150,110));
	states = [];
	cs = [];
	for (let i = 0; i < h; i++){
		let aux = [];
		let auxc = [];
		for (let j = 0; j < w; j++){
			aux[j] = 0;
			auxc.push(bg);
		}
		states[i] = aux;
		cs[i] = auxc;
	}
}
