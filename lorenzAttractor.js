  // SETTINGS
var bckgrdcolor = 250; 	// background color (0, 255)
var myWidth = 600, myHeight = 600; // width/height
var xbounds = [-30, 30];	// bounds for x axis
var xticks  = [-20, -10, 0, 10, 20];
var xlabel  = 'x';
var ybounds = [-5, 100];	// bounds for y axis
var yticks  = [0, 30, 60, 90];
var ylabel  = 'z';
var ptSize  = 2;		// marker size
var s = 10, b = 8/3, r = 28;	// parameters
var rmin = 1, rmax = 35;	// range for r parameter
var dr = 1;			// minimal change of r
var dt = 0.01;		// step size
var tinit = 20;		// initial time to neglect

  // global variables
var vec = [];	// state of model
var pos = [];	// position of dot
var plotNew = true; 		// refresh whole plot
var isRunning = false;
var t = 0;		// global time
var fp = [];		// fixed points

/**
 * returns initial position
 */
function setInitialPosition() {
  vec[0] =  Math.random() * 2 - 1 ;
  vec[1] =  Math.random() * 2 - 1 ;
  vec[2] = 30 * ( Math.random() * 2 - 1) + 10;
}

/**
 * computes the position on canvas
 */
function map2canvas(x, y) {
  var cpos = [];
  cpos[0] = (x-xbounds[0])/(xbounds[1]-xbounds[0])*myWidth;
  cpos[1] = (y-ybounds[1])/(ybounds[0]-ybounds[1])*myHeight;
  return cpos;
}

/**
 * computes next state of Lorenz system
 */
function stepLorenz() {
  var dx, dy, dz;
  var xh, yh, zh;
  var x = vec[0], y = vec[1], z = vec[2];

  dx = s * (y - x);
  dy = x * (r - z) - y;
  dz = x * y - b * z;

  vec[0] += dx * dt;
  vec[1] += dy * dt;
  vec[2] += dz * dt;
  t = t + dt;
}

/**
 * draw axes for plot
 */
function drawAxes() {
  var yticklen = 0.01*(xbounds[1]-xbounds[0])
  var xticklen = 0.01*(ybounds[1]-ybounds[0])
  stroke('black');
  fill(0);
  textSize(12);
  textFont('Georgia');
    // x axis
  var xlabelpos = map2canvas(0.95*xbounds[1], ybounds[0]+xticklen);
  strokeWeight(0);
  text(xlabel, xlabelpos[0], xlabelpos[1]);
  strokeWeight(1);
  for ( i =0 ; i<xticks.length ; i++ ) {
    var tickpos1 = map2canvas(xticks[i], ybounds[0]);
    var tickpos2 = map2canvas(xticks[i], ybounds[0]+xticklen);
    line(tickpos1[0], tickpos1[1], tickpos2[0], tickpos2[1]);
    var ticklabelpos1 = map2canvas(xticks[i], ybounds[0]+2*xticklen);
    strokeWeight(0);
    text(xticks[i], ticklabelpos1[0], ticklabelpos1[1]);
    strokeWeight(1);
    var tickpos3 = map2canvas(xticks[i], ybounds[1]-xticklen);
    var tickpos4 = map2canvas(xticks[i], ybounds[1]);
    line(tickpos3[0], tickpos3[1], tickpos4[0], tickpos4[1]);
  }
    // y axis
  var ylabelpos = map2canvas(xbounds[0]+yticklen, 0.95*ybounds[1]);
  strokeWeight(0);
  text(ylabel, ylabelpos[0], ylabelpos[1]);
  strokeWeight(1);
  for ( i =0 ; i<yticks.length ; i++ ) {
    var tickpos1 = map2canvas(xbounds[0], yticks[i]);
    var tickpos2 = map2canvas(xbounds[0]+yticklen, yticks[i]);
    line(tickpos1[0], tickpos1[1], tickpos2[0], tickpos2[1]);
    var ticklabelpos1 = map2canvas(xbounds[0]+2*yticklen, yticks[i]);
    strokeWeight(0);
    text(yticks[i], ticklabelpos1[0], ticklabelpos1[1]);
    strokeWeight(1);
    var tickpos3 = map2canvas(xbounds[1]-yticklen, yticks[i]);
    var tickpos4 = map2canvas(xbounds[1], yticks[i]);
    line(tickpos3[0], tickpos3[1], tickpos4[0], tickpos4[1]);
  }
}

/**
 * prints time to display
 */
function printTime(t) {
  var tfield = document.getElementById("timefield");
  tfield.innerHTML = Math.round(100*t)/100;
}

/**
 * plot fixed points
 */
function plotFixedPoints(t) {
  for ( i=0; i<3; i++ ) {
    var fppos = map2canvas(fp[i][0], fp[i][2]);
    stroke('blue');
    ellipse(fppos[0], fppos[1], 5, 5);
  }
}

/**
 * setup function for initializing animation
 */
function setup() {
  width = myWidth, height = myHeight;		// specify width/height
  var canvas = createCanvas(width, height);	// create canvas
  canvas.parent('container');			// insert canvas to container		
    // modify container to fit canvas
  var container = document.getElementById('container');
  container.style.width = width;
  container.style.height = height;
    // set initial position
  setInitialPosition();
  pos = map2canvas(vec[0], vec[2]);
    // background color
  background(bckgrdcolor);
    // prepare slider
  document.getElementById('rhovalue').innerHTML = r;
  var slider = document.getElementById('sl_rho');
  slider.min = rmin;
  slider.max = rmax;
  slider.value = r;
  drawAxes(); // draw the axes
  t = 0;
  printTime(t);
    // compute fixed points
  fp[0] = [ 0, 0, 0 ];
  fp[1] = [ Math.sqrt(b*(r-1)), Math.sqrt(b*(r-1)), r-1 ];
  fp[2] = [ -Math.sqrt(b*(r-1)), -Math.sqrt(b*(r-1)), r-1 ];
}

/**
 * draw function iterating animation
 */
function draw() {
    // monitor buttons
  if ( r - dr < rmin ) { document.getElementById("btn_decrease").disabled = true; }
  else { document.getElementById("btn_decrease").disabled = false; }
  if ( r + dr > rmax ) { document.getElementById("btn_increase").disabled = true; }
  else { document.getElementById("btn_increase").disabled = false; }
    // sleep when stopped
  if ( !isRunning) return;
    // check whether new plot
  if ( plotNew ) { // new plot
    t = 0;
    background(bckgrdcolor);
    drawAxes(); // draw the axes
    plotFixedPoints();
    plotNew = false;
    setInitialPosition();
    pos = map2canvas(vec[0], vec[2]);
  }
    // compute next step
  oldpos = pos;
  stepLorenz();
  pos = map2canvas(vec[0], vec[2]);

    // draw new line segment
  stroke('red');
  line(oldpos[0], oldpos[1], pos[0], pos[1]);
  printTime(t);
}

/**
 * read value from slider and update parameter
 */
function updateSlider(sliderid, valueid) {
  if ( isRunning ) { startStop(); }
  var slider = document.getElementById(sliderid);
  document.getElementById(valueid).innerHTML = slider.value;
  r = slider.value;
  plotNew = true;
  setup();
}

/**
 * start or stop simulation
 */
function startStop() {
  if ( isRunning ) {
    isRunning = false;
    document.getElementById('btn_startstop').innerHTML = 'START';
  } else {
    isRunning = true;
    document.getElementById('btn_startstop').innerHTML = 'STOP';
  }
}

/**
 * stop and reset system
 */
function reset() {
  if ( isRunning ) { startStop(); }
  plotNew = true;
  setup();
}

/**
 * decrease button event
 */
function decrease() {
  if ( isRunning ) { startStop(); }
  r = r - dr;
  document.getElementById('rhovalue').innerHTML = r;
  document.getElementById('sl_rho').value = r;
  plotNew = true;
  setup();
}

/**
 * increase button event
 */
function increase() {
  if ( isRunning ) { startStop(); }
  r = r + dr;
  document.getElementById('rhovalue').innerHTML = r;
  document.getElementById('sl_rho').value = r;
  plotNew = true;
  setup();
}
