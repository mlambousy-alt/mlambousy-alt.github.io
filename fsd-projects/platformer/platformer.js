$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(118, 0, 233)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    toggleGrid();
    // TODO 2 - Create Platforms
    createPlatform(200, 670, 200, 30, "red")
    createPlatform(500, 600, 200, 30, "red")
    createPlatform(700, 500, 700, 30, "red")
    createPlatform(700, 270, 700, 30, "red")
    createPlatform(200, 470, 200, 30, "red")
    createPlatform(450, 400, 150, 30, "red")
    createPlatform(0, 270, 400, 30, "red")
    // TODO 3 - Create Collectables
    createCollectable("diamond", 1200, 400,)
    createCollectable("diamond", 300, 400,)
    createCollectable("diamond", 1200, 190,)
    // TODO 4 - Create Cannons
    createCannon("right", 280, 1500)
    createCannon("top", 370, 1500)
    createCannon("left", 380, 1500)


    
    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
