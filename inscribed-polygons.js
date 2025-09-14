
// Set the size and the number of pixels of the canvas.
let cvElement = document.querySelector("canvas");
let eDimensions = cvElement.getBoundingClientRect();
cvElement.width = eDimensions.width * window.devicePixelRatio;
cvElement.height = eDimensions.height * window.devicePixelRatio;
cvElement.style.width = `${eDimensions.width}`;
cvElement.style.height = `${eDimensions.height}`;

// Scale to CSS coordinates.
let cvContext = cvElement.getContext("2d");
cvContext.scale(window.devicePixelRatio, window.devicePixelRatio);

// Set the action for button clicks.
let btElement = document.querySelector("button");
btElement.addEventListener("click", InscribeRestart);

// Reload the page if a mobile device changes screen orientation.
window.screen.orientation.addEventListener("change", () => window.location.reload());

// Begin with a triangle.
InscribePolygons.numSides = 3;

// A flag to track animation (so a client doesn't interrupt by clicking the button repeatedly).
InscribePolygons.playing = true;

// Initial draw call.
InscribePolygons();

/*
    The draw function.
*/
function InscribePolygons()
{

    // Clear the canvas.
    cvContext.save();
    cvContext.setTransform(1, 0, 0, 1, 0, 0);
    cvContext.clearRect(0, 0, cvElement.width, cvElement.height);
    cvContext.restore();

    // Set the center and radius of the circle.
    let cx = eDimensions.width / 2;
    let cy = eDimensions.height / 2;
    let radius = cx - 10;

    // Draw the circle.
    cvContext.beginPath();
    cvContext.arc(cx, cy, radius, 0, 2 * Math.PI, false);
    cvContext.closePath();
    cvContext.lineWidth = 6;
    cvContext.fillStyle = "#C0C0C0";
    cvContext.stroke();
    cvContext.fill();

    // Place the first vertex of the polygon at the 12 o'clock position.
    cvContext.beginPath();
    cvContext.moveTo(cx, 10);

    // Calculate angles based on the number of sides.
    let deltaTheta = 2 * Math.PI / InscribePolygons.numSides;
    let angle = 0;

    // Connect the vertices around the circle.
    for (let i = 0; i < InscribePolygons.numSides; ++i)
    {
        cvContext.lineTo(cx + radius * Math.sin(angle), cy - radius * Math.cos(angle));
        angle += deltaTheta;
    }

    // Draw the polygon.
    cvContext.closePath();
    cvContext.lineWidth = 2;
    cvContext.stroke();
    cvContext.fill();

    // Call this function every second adding one more side to the polygon (max 12).
    if (InscribePolygons.numSides < 12)
    {
        ++InscribePolygons.numSides;
        setTimeout(InscribePolygons, 1000);
    }
    else
    {
        InscribePolygons.playing = false;
    }
}

/*
    Restarts the animation.
*/
function InscribeRestart()
{
    // Don't restart if still animating.
    if (InscribePolygons.playing)
    {
        return;
    }
    else
    {
        // Reset and call the draw function.
        InscribePolygons.numSides = 3;
        InscribePolygons.playing = true;
        InscribePolygons();
    }
}
