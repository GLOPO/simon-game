let bottleColors = ["red", "blue", "yellow", "green"];
let gamePattern = [];
var userClickedPattern = [];
var level = 0;

const nextSequence = () => {
  let randomNumber = Math.floor(Math.random() * 4);
  let randomChosenColor = bottleColors[randomNumber];
  gamePattern.push(randomChosenColor);

  $("#" + randomChosenColor)
    .fadeOut(50)
    .fadeIn(50)
    .fadeOut(50)
    .fadeIn(50);

  playSound(randomChosenColor);

  level++;
  $("#level-title").text(`Level ${level}`);
};

const playSound = (name) => {
  var sound = new Audio(`./sounds/${name}.mp3`);
  sound.play();
};

const animatePress = (currentColor) => {
  $("#" + currentColor).addClass("pressed");

  setTimeout(() => {
    $("#" + currentColor).removeClass("pressed");
  }, 100);
};

const startOver = () => {
  level = 0;
  userClickedPattern = [];
  gamePattern = [];
};

const checkAnswer = (currentLevel) => {
  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    console.log("Success");
    if (
      userClickedPattern.length === gamePattern.length &&
      userClickedPattern.every((color, index) => color === gamePattern[index])
    ) {
      setTimeout(() => {
        nextSequence();
        userClickedPattern = [];
      }, 30);
    }
  } else {
    playSound("wrong");
    $("body").addClass("game-over");
    setTimeout(() => {
      $("body").removeClass("game-over");
    }, 200);

    $("#level-title").text("Game Over, Press any key to restart");

    startOver();
  }
};

$("div[type='button']").on("click", function () {
  var userChosenColor = $(this).attr("id");
  userClickedPattern.push(userChosenColor);
  animatePress(userChosenColor);

  const index = userClickedPattern.length - 1;

  checkAnswer(index);
});

$(document).keypress(() => {
  nextSequence();
  $("#level-title").text(`Level ${level}`);
});
