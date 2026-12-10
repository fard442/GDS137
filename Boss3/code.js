var canvas = document.getElementById("myCanvas");
var pen = canvas.getContext("2d");

//listeners
document.addEventListener("keydown", upPlayer1);
document.addEventListener("keydown", downPlayer1);
// document.addEventListener("keydown", upPlayer2);
// document.addEventListener("keydown", downPlayer2);

var p1Wins = 0;
// var p2Wins = 0;

var timer;

var interval = 1000/60;
timer = setInterval(animate, interval);

class GameObject {
    constructor(canvas, pen){
        this.canvas = canvas;
        this.pen = pen;

        this.x = canvas.width/4;
        this.y = canvas.height/3;
        this.lastPosY = 0;

        this.width = 250;
        this.height = 40;

        this.top = this.y
        this.left = this.x
        this.right = this.x + this.width
        this.bottom = this.y + this.height
        
        this.color = "white";

        this.vx = 30;
        this.vy = 30;
        this.friction = 0;
        this.gravity = 0;

        this.counter = 0;
    }

    drawCircle(){
        this.pen.beginPath();
        this.color = "magenta"
        this.pen.arc(this.x, this.y, 40, 0, Math.PI *2);
        this.pen.fillStyle = this.color;
        this.pen.fill();
        this.pen.closePath();
    }

    drawRect(){
        this.color = "cyan"
        this.pen.fillStyle = this.color;
        this.pen.fillRect(this.x, this.y, this.width, this.height);
    }
}

var player1 = new GameObject(canvas, pen);
// var player2 = new GameObject(canvas, pen);
var ball = new GameObject(canvas, pen);
player1.x = canvas.width/2;
player1.y = canvas.height - 50;
ball.x = canvas.width/2
ball.y = canvas.height/2
// player2.x = canvas.width - 30;
ball.vx = 0;
ball.vy = 1;

function animate(){
    pen.clearRect(0, 0, canvas.width, canvas.height);

    player1.top = player1.y - player1.height/2
    player1.right = player1.x + player1.width
    player1.left = player1.x
    player1.bottom = player1.y + player1.height

    // player2.top = player2.y
    // player2.right = player2.x + player2.width
    // player2.left = player2.x
    // player2.bottom = player2.y + player2.height

    //yellow divider
    pen.save();
    pen.strokeStyle = "yellow";
    pen.beginPath();
    pen.moveTo(ball.x, ball.y);
    pen.lineTo(player1.x + 125, player1.y);
    pen.closePath();
    pen.lineWidth = 5;
    pen.stroke();
    pen.restore();

    //text hud for score
    pen.fillStyle = "grey";
    pen.font = "20px arial";
    pen.fillText(`Score: `, 80, 25)
    pen.fillText(`${p1Wins}`, 145, 25)
    
    //game objects
    player1.drawRect();

    ball.drawCircle();

    // player2.drawRect();
    
    //boundaries of screen for paddle
    checkBorders1();
    // checkBorders2();

    //esoteric code that needs to be here
    //and program will not work if missing
    ball.x += ball.vx;
    ball.y += ball.vy;

    //side collisions
    if(ball.x > canvas.width){
        ball.vx = ball.vx * -1;
        ball.vy = ball.vy * -1;
    } 
    else if (ball.x < canvas.width - canvas.width){
        ball.vx = ball.vx * -1;
        ball.vy = ball.vy * -1;
    }

    //top and bottom collision
    if(ball.y + 30 > canvas.height){
        ball.vy = ball.vy * -1;
    } 
    if (ball.y - 30 < canvas.height - canvas.height){
        ball.vy = ball.vy * -1;
        p1Wins = 0;
    }

    //paddle collision
    if(ball.x <= player1.right && ball.x >= player1.left && ball.y >= player1.top - 15 && ball.y <= player1.bottom)
    {
        //first third/top part of paddle
        if(ball.y <= player1.y && ball.y >= player.y)
        {
            ball.vx = ball.vx * -1;
            ball.vy = ball.vy * -1;
            console.log("what")
        }
        //bottom part
        // if(ball.y >= player1.bottom - 55)
        // {
        //     ball.vx = ball.vx * -1.5;
        //     ball.vy = ball.vy * -1.5;
        //     console.log("are")
        // } else 
        //     {
        //         ball.vx = 0;
        //         ball.vy = 0;
        //         console.log("you")
        //     }
        p1Wins += 1;
    }
    
    //paddle 2 collision
    // if(ball.x <= player2.right + 5 && ball.x >= player2.left && ball.y >= player2.top && ball.y <= player2.bottom)
    // {
    //     //first third/top part of paddle
    //     if(ball.y - 55 <= player2.y - player2.height / 6)
    //     {
    //         console.log("top")
    //         ball.vx = -3
    //         ball.vy = +3
    //     }
    //     //bottom part
    //     if(ball.y >= player2.bottom - 55)
    //     {
    //         console.log("bot")
    //         ball.vx = -3
    //         ball.vy = -3
    //     } else 
    //         {
    //             console.log("mid")
    //             ball.vx = -3
    //         }
    // }
}
    
    


//out of bounds boxes
function checkBorders1(){
    if(player1.x + player1.width >= canvas.width){
        player1.x = canvas.width - 251;
    } else if (player1.x - 1 < canvas.width - canvas.width){
        player1.x = canvas.width - canvas.width;
    }
}

// function checkBorders2(){
//     if(player2.y + 151 >= canvas.height){
//         player2.y = canvas.height - 151;
//         // console.log(player1.lastPosY);
//     } else if (player2.y - 1 < canvas.height - canvas.height){
//         player2.y = canvas.height - canvas.height;
//         // console.log("b");
//     }
// }

function upPlayer1(w){
    if(w.keyCode == 87)
	{
		player1.x -= player1.vx
	} 
}

// function upPlayer2(ArrowUp){
//     if(ArrowUp.keyCode == 38)
// 	{
// 		player2.y -= player2.vy
// 	} 
// }

function downPlayer1(s){
    if(s.keyCode == 83)
	{
		player1.x += player1.vx
	}
}

// function downPlayer2(ArrowDown){
//     if(ArrowDown.keyCode == 40)
// 	{
// 		player2.y += player1.vy
// 	}
// }