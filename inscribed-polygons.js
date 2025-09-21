/************************/
/** Inscribed Polygons **/
/************************/

// Global variables.
let resizeTimer, drawTimer, rect;

// HTML elements.
const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");
const button = document.querySelector("button");

// Window events.
window.addEventListener("load", event => InitCanvas(event));
window.addEventListener("resize", event => ResizeHandler(event));

/*
    Prepare to draw.
*/
function InitCanvas(event)
{
    switch (event.type)
    {
        case "load":
        {
            // Get the dimensions of the canvas.
            rect = canvas.getBoundingClientRect();

            // Set the action for button clicks.
            button.addEventListener("click", InscribeRestart);

            break;
        }
        case "resize":
        {
            //Size the canvas depending on the viewport size.
            if (window.innerWidth > 1100 && window.innerHeight > 1100)
            {
                rect.width = 1000; rect.height = 1000;
            }
            if ((window.innerWidth >= 1000 && window.innerWidth < 1100) || (window.innerHeight >= 1000 && window.innerHeight < 1100))
            {
                rect.width = 900; rect.height = 900;
            }
            if ((window.innerWidth >= 900 && window.innerWidth < 1000) || (window.innerHeight >= 900 && window.innerHeight < 1000))
            {
                rect.width = 800; rect.height = 800;
            }
            if ((window.innerWidth >= 800 && window.innerWidth < 900) || (window.innerHeight >= 800 && window.innerHeight < 900))
            {
                rect.width = 700; rect.height = 700;
            }
            if ((window.innerWidth >= 700 && window.innerWidth < 800) || (window.innerHeight >= 700 && window.innerHeight < 800))
            {
                rect.width = 600; rect.height = 600;
            }
            if ((window.innerWidth >= 600 && window.innerWidth < 700) || (window.innerHeight >= 600 && window.innerHeight < 700))
            {
                rect.width = 500; rect.height = 500;
            }
            if ((window.innerWidth >= 500 && window.innerWidth < 600) || (window.innerHeight >= 500 && window.innerHeight < 600))
            {
                rect.width = 400; rect.height = 400;
            }
            if ((window.innerWidth >= 400 && window.innerWidth < 500) || (window.innerHeight >= 400 && window.innerHeight < 500))
            {
                rect.width = 300; rect.height = 300;
            }
            if ((window.innerWidth >= 300 && window.innerWidth < 400) || (window.innerHeight >= 300 && window.innerHeight < 400))
            {
                rect.width = 200; rect.height = 200;
            }
        }
    }

    // Set the size of the canvas.
    canvas.style.width = rect.width + "px";
    canvas.style.height = rect.height + "px";

    // Set the resolution of the canvas.
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;

    // Scale to CSS coordinates.
    context.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Begin with a triangle.
    InscribePolygons.numSides = 3;

    // A flag to draw the initial polygon but not animate yet.
    InscribePolygons.init = true;

    // Initial draw call.
    InscribePolygons();
}

/*
    Draw and animate.
*/
function InscribePolygons()
{

    // Clear the canvas.
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.restore();

    // Set the center and radius of the circle.
    let cx = rect.width / 2;
    let cy = rect.height / 2;
    let radius = cx - 10;

    // Draw the circle.
    context.beginPath();
    context.arc(cx, cy, radius, 0, 2 * Math.PI, false);
    context.closePath();
    context.lineWidth = 6;
    context.fillStyle = "#C0C0C0";
    context.stroke();
    context.fill();

    // Place the first vertex of the polygon at the 12 o'clock position.
    context.beginPath();
    context.moveTo(cx, 10);

    // Calculate angles based on the number of sides.
    let deltaTheta = 2 * Math.PI / InscribePolygons.numSides;
    let angle = 0;

    // Connect the vertices around the circle.
    for (let i = 0; i < InscribePolygons.numSides; ++i)
    {
        context.lineTo(cx + radius * Math.sin(angle), cy - radius * Math.cos(angle));
        angle += deltaTheta;
    }

    // Draw the polygon.
    context.closePath();
    context.lineWidth = 3;
    context.stroke();
    context.fill();

    // Don't animate when page loads or when resizing.
    if (InscribePolygons.init)
    {
        InscribePolygons.init = false;
        InscribePolygons.playing = false;
        return;
    }

    // Call this function every second adding one more side to the polygon (max 12).
    if (InscribePolygons.numSides < 12)
    {
        ++InscribePolygons.numSides;
        drawTimer = setTimeout(InscribePolygons, 1000);
    }
    else
    {
        // A flag to track animation.
        InscribePolygons.playing = false;
    }
}

/*
    Restart the animation.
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

/*
    Resize the canvas.
*/
function ResizeHandler(event)
{
    // Minimize the amount of resize events we respond to.
    if (resizeTimer) { clearTimeout(resizeTimer); }

    // Stop animating if necessary.
    if (drawTimer) { clearTimeout(drawTimer); }

    // InitCanvas resizes the canvas.
    resizeTimer = setTimeout(() => InitCanvas(event), 200);
}
