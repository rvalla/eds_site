let s, m, w, h;
let bg, c, ac, ax, ay, cs;
let polysize, depth;
let clicks;
let states;
let activelevel;

function setup() {
	createCanvas(windowWidth, windowHeight);
	thecanvas = document.getElementsByTagName("canvas")[0];
	thecanvas.addEventListener("mousedown", processEv, false);
	let config = getURLParams();
	frameRate(24);
	startConfig(config);
	background(bg);
	stroke(245,240,222);
	strokeWeight(2);
	noLoop();
}

function draw() {
	background(bg);
	for (let l = depth-1; l > -1; l--){
		for (let i = h-1; i > -1; i--){
			for (let j = 0; j < w; j++){
				if (states[l][i][j] === 1) {
					fill(cs[l][i][j]);
					offset = s/2 * l + m*l;
					drawCube(offset+4+m+(s+m)*j,-offset+4+m+(s+m)*i,s,s);
				}
			}
		}
	}
	showLevel();
}

function drawCube(x, y, s, s){
	quad(x + s, y, x + 1.5 * s, y - 0.5 * s, x + 1.5 * s, y + 0.5 * s, x + s, y + s);
	quad(x, y, x + s, y, x + 1.5 * s, y - 0.5 * s, x + 0.5 * s, y - 0.5 * s);
	rect(x, y, s, s);
}

function showLevel(){
	fill(160,130,60);
	textAlign(CENTER, CENTER);
	textSize(s);
	text("+", s/2+m, s/2+m);
	text("-", s/2+m, 2*(s+m) + s/2);
	text("X", s/2+m, 3*(s+m) + s/2);
	recth = s / depth;
	for (let i = 0; i < depth; i++){
		if (i === activelevel){
			fill(255,180,0);
		} else {
			fill(160,130,60);
		}
		rect(m, s + (recth*i+recth), s, recth);
	}
}

function processEv(){
	if (mouseX < (s+m) && mouseY < 4 * (s+m)){
		if (mouseY < (s+m)) {
			changeDepth(1);
		} else if (mouseY < 3*(s+m)) {
			changeDepth(-1);
		} else if (mouseY < 4*(s+m)) {
			cleanScreen();
		}
	} else {
		ax = floor((mouseX - s/2 * activelevel - m*activelevel) / (s + m));
		ay = floor((mouseY + s/2 * activelevel + m*activelevel) / (s + m));
		activateCube(ax,ay);
	}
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
	if (key === "+"){
		activelevel = (activelevel + 1)%depth;
		activateCube(ax,ay);
	}
	if (key === "-"){
		activelevel = (activelevel - 1)%depth;
		if (activelevel < 0) {
			activelevel = activelevel + depth;
		}
		activateCube(ax,ay);
	}
	if (keyCode === BACKSPACE || keyCode === DELETE){
		cleanScreen();
		clicks = 0;
	}
	if (key === "s" || key === "S") {
		saveCanvas("eds_polycubes.png");
	}
	redraw();
}

function changeDepth(direction){
	if (direction > 0) {
		activelevel = (activelevel + 1)%depth;
	} else {
		activelevel = (activelevel - 1)%depth;
		if (activelevel < 0){
			activelevel += depth;
		}
	}
}

function activateCube(x,y) {
	try {
			states[activelevel][y][x] = (states[activelevel][y][x] + 1) % 2;
			if (states[activelevel][y][x] === 1) {
				checkColor(clicks);
				cs[activelevel][y][x] = c[ac];
				clicks = (clicks + 1) % polysize;
			} else {
				clicks -= 1;
			}
		} catch (e) {
			print("Click is out of the matrix...");
		}
}

function cleanScreen(){
		for (let l = depth-1; l > -1; l--){
		for (let i = h-1; i > -1; i--){
			for (let j = 0; j < w; j++){
				if (states[l][i][j] === 1) {
					states[l][i][j] = 0;
				}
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
	number = Number(config.depth);
	if (typeof(number) === "number" && Number.isInteger(number)) {
    	depth = number;
	} else {
    	depth = 4;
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
	ax = floor(w/2);
	ay = floor(h/2);
	activelevel = 0;
	clicks = 0;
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
	for (l = 0; l < depth; l++){
		let level = [];
		let clevel = [];
		for (let i = 0; i < h; i++){
			let aux = [];
			let auxc = [];
			for (let j = 0; j < w; j++){
				aux[j] = 0;
				auxc.push(bg);
			}
			level[i] = aux;
			clevel[i] = auxc;
		}
		states[l] = level;
		cs[l] = clevel;
	}
}
