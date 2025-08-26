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