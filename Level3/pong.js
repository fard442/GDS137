var canvas = document.getElementById("myCanvas");
var pen = canvas.getContext("2d");

var img = document.getElementById("ric");

//listeners
document.addEventListener("keydown", upPlayer1);
document.addEventListener("keydown", downPlayer1);
document.addEventListener("keydown", upPlayer2);
document.addEventListener("keydown", downPlayer2);

var p1Wins = 0;
var p2Wins = 0;

var timer;

var interval = 1000/60;
timer = setInterval(animate, interval);

class GameObject {
    constructor(canvas, pen){
        this.canvas = canvas;
        this.pen = pen;
        this.img = ric;

        this.x = canvas.width/4;
        this.y = canvas.height/3;
        this.lastPosY = 0;

        this.width = 10;
        this.height = 150;

        this.top = this.y
        this.left = this.x
        this.right = this.x + this.width
        this.bottom = this.y + this.height
        
        this.color = "white";

        this.vx = 30;
        this.vy = 30;

        this.counter = 0;
    }

    drawCircle(){
        this.pen.beginPath();
        this.color = "blue"
        this.pen.arc(this.x, this.y, 15, 0, Math.PI *2);
        this.pen.fillStyle = this.color;
        this.pen.fill();
        this.pen.closePath();
    }

    drawRect(){
        this.color = "red"
        this.pen.fillStyle = this.color;
        this.pen.fillRect(this.x, this.y, this.width, this.height);
    }
    
    drawBall(){
        pen.drawImage(this.img, this.x - 30, this.y - 30, this.width, this.height);
    }
}

var testBar = new GameObject(canvas, pen);

var player1 = new GameObject(canvas, pen);
var player2 = new GameObject(canvas, pen);
var ball = new GameObject(canvas, pen);
player1.x = 20;
player2.x = canvas.width - 30;
ball.vx = 3;
ball.vy = 2;
ball.height = 50;
ball.width = 50;

testBar.x = 60

function animate(){
    pen.clearRect(0, 0, canvas.width, canvas.height);

    player1.top = player1.y
    player1.right = player1.x + player1.width
    player1.left = player1.x
    player1.bottom = player1.y + player1.height

    player2.top = player2.y
    player2.right = player2.x + player2.width
    player2.left = player2.x
    player2.bottom = player2.y + player2.height

    //yellow divider
    pen.save();
    pen.strokeStyle = "yellow";
    pen.beginPath();
    pen.moveTo(380, 0);
    pen.lineTo(380, canvas.height);
    pen.closePath();
    pen.lineWidth = 5;
    pen.stroke();
    pen.restore();

    //text hud for score
    pen.fillStyle = "black";
    pen.font = "20px arial";
    pen.fillText(`Player 1 | Player 2`, 300, 25)
    pen.fillText(`${p1Wins} - ${p2Wins}`, 360, 50)
    
    //game objects
    player1.drawRect();

    // ball.drawCircle();
    ball.drawBall();

    player2.drawRect();
    
    //boundaries of screen
    checkBorders1();
    checkBorders2();

    //esoteric code that needs to be here
    //and program will not work if missing
    ball.x += ball.vx;
    ball.y += ball.vy;

    //side collisions
    if(ball.x > canvas.width){
        ball.x = canvas.width/2;
        ball.y = canvas.height/2;
        p1Wins += 1;
    } 
    else if (ball.x < canvas.width - canvas.width){
        ball.x = canvas.width/2;
        ball.y = canvas.height/2;
        p2Wins += 1;
    }

    //top and bottom collision
    if(ball.y + 30 > canvas.height){
        ball.vy = -3;
    } else if (ball.y - 30 < canvas.height - canvas.height){
        ball.vy = 3;
    }

    //paddle collision
    if(ball.x <= player1.right + 5 && ball.x >= player1.left && ball.y >= player1.top && ball.y <= player1.bottom)
    {
        //first third/top part of paddle
        if(ball.y - 55 <= player1.y - player1.height / 6)
        {
            ball.vx = +3
            ball.vy = -3
        }
        //bottom part
        if(ball.y >= player1.bottom - 55)
        {
            ball.vx = +3
            ball.vy = +3
        } else 
            {
                ball.vx = 3
            }
        
    }
    
    //paddle 2 collision
    if(ball.x <= player2.right + 5 && ball.x >= player2.left && ball.y >= player2.top && ball.y <= player2.bottom)
    {
        //first third/top part of paddle
        if(ball.y - 55 <= player2.y - player2.height / 6)
        {
            console.log("top")
            ball.vx = -3
            ball.vy = +3
        }
        //bottom part
        if(ball.y >= player2.bottom - 55)
        {
            console.log("bot")
            ball.vx = -3
            ball.vy = -3
        } else 
            {
                console.log("mid")
                ball.vx = -3
            }
    }
}
    
    


//out of bounds boxes
function checkBorders1(){
    if(player1.y + 151 >= canvas.height){
        player1.y = canvas.height - 151;
        // console.log(player1.lastPosY);
    } else if (player1.y - 1 < canvas.height - canvas.height){
        player1.y = canvas.height - canvas.height;
        // console.log("b");
    }
}

function checkBorders2(){
    if(player2.y + 151 >= canvas.height){
        player2.y = canvas.height - 151;
        // console.log(player1.lastPosY);
    } else if (player2.y - 1 < canvas.height - canvas.height){
        player2.y = canvas.height - canvas.height;
        // console.log("b");
    }
}

function upPlayer1(w){
    if(w.keyCode == 87)
	{
		player1.y -= player1.vy
	} 
}

function upPlayer2(ArrowUp){
    if(ArrowUp.keyCode == 38)
	{
		player2.y -= player2.vy
	} 
}

function downPlayer1(s){
    if(s.keyCode == 83)
	{
		player1.y += player1.vy
	}
}

function downPlayer2(ArrowDown){
    if(ArrowDown.keyCode == 40)
	{
		player2.y += player1.vy
	}
}