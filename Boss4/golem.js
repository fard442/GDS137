var canvas = document.getElementById("myCanvas");
var pen = canvas.getContext("2d");

var eliminations = 0;

var timer;
var shotTimer;

var interval = 1000/60;
var shotInterval = 1000/10;

timer = setInterval(animate, interval);
// shotTimer = setInterval(shoot, shotInterval);

class GameObject {
    constructor(canvas, pen){
        this.canvas = canvas;
        this.pen = pen;

        this.x = canvas.width/2;
        this.y = canvas.height/2;
        this.lastPosX = 0;
        this.lastPosY = 0;

        this.width = 25;
        this.height = 25;

        this.top = this.y
        this.left = this.x
        this.right = this.x + this.width
        this.bottom = this.y + this.height
        
        this.color = "white";

        this.vx = 1;
        this.vy = 1;

        this.hitPoints = 0;
        this.aggro = false;
        this.isFired = false;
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
    
    drawPlayer(){
        this.pen.beginPath();
        this.color = "blue"
        this.pen.arc(this.x, this.y, 10, 0, Math.PI *2);
        this.pen.fillStyle = this.color;
        this.pen.fill();
        this.pen.closePath();
        this.hitPoints = 100;
    }

    drawEnemy(){
        this.color = "red"
        this.pen.fillStyle = this.color;
        this.pen.fillRect(this.x, this.y, this.width, this.height);
        this.hitPoints = 2;
        this.vx = 0.2;
        this.vy = 0.2;
        this.aggro = true;
    }

    drawProjectile(){
        this.pen.beginPath();
        this.color = "black"
        this.pen.arc(this.x, this.y, 15, 0, Math.PI *2);
        this.pen.fillStyle = this.color;
        this.pen.fill();
        this.pen.closePath();
        this.hitPoints = 1;
    }
}

var player = new GameObject(canvas, pen);
var enemy = new GameObject(canvas, pen);
var projectile = new GameObject(canvas, pen);
var bulletIndex = [];
var numberOfProjectiles = 100000;

for (var i=0; i < numberOfProjectiles; i++){
    bulletIndex[i] = new GameObject(canvas, pen);
    
}

player.x = canvas.width/2;
enemy.x = 200

function animate(){
    pen.clearRect(0, 0, canvas.width, canvas.height);
    
//  <essential mechanics>

    //hitbox
    player.top = player.y
    player.right = player.x + player.width
    player.left = player.x
    player.bottom = player.y + player.height

    //enemy pathfinding
    function seek()
    {
        if (enemy.x < player.x)
        {
            enemy.x += enemy.vx;
        }
        else if (enemy.x > player.x){
            enemy.x -= enemy.vx;
        }
        if (enemy.y < player.y)
        {
            enemy.y += enemy.vy;
        }
        else if (enemy.y > player.y)
        {
            enemy.y -= enemy.vy;
        }
    }

    if(enemy.aggro == true)
    {
        seek();
    }

    //player attacking
    player.lastPosX = player.x;
    player.lastPosY = player.y;
    projectile.x = player.lastPosX;
    projectile.y = player.lastPosY;
    // function shoot()
    // {
    //     projectile.drawProjectile();
    //     enemy.lastPosX = enemy.x;
    //     enemy.lastPosY = enemy.y;
    //     if (projectile.x < enemy.lastPosX)
    //     {
    //         projectile.x += projectile.vx;
    //     }
    //     else if (projectile.x > enemy.lastPosX){
    //         projectile.x -= projectile.vx;
    //     }
    //     if (projectile.y < enemy.lastPosY)
    //     {
    //         projectile.y += projectile.vy;
    //     }
    //     else if (projectile.y > enemy.lastPosY)
    //     {
    //         projectile.y -= projectile.vy;
    //     }
    // }

    // if(enemy.aggro == true && projectile.isFired == false)
    // {
    //     shoot();
    // }

    //text hud for score
    // pen.fillStyle = "black";
    // pen.font = "20px arial";
    // pen.fillText(`Player 1 | Player 2`, 300, 25)
    // pen.fillText(`${p1Wins} - ${p2Wins}`, 360, 50)
    
    //game objects
    player.drawPlayer();
    enemy.drawEnemy();
    // projectile.drawProjectile();
    

    
    if(arrowUp || w)
	{
		player.y -= player.vy
	}
	if(arrowLeft || a)
	{
		player.x -= player.vx
	}
	if(arrowRight || d)
	{
		player.x += player.vx
	}
    if(arrowDown || s)
	{
		player.y += player.vy
	}

    //boundaries of screen
    // checkBorders1();
    // checkBorders2();


    //side collisions
    // if(ball.x > canvas.width){
    //     ball.x = canvas.width/2;
    //     ball.y = canvas.height/2;
    //     p1Wins += 1;
    // } 
    // else if (ball.x < canvas.width - canvas.width){
    //     ball.x = canvas.width/2;
    //     ball.y = canvas.height/2;
    //     p2Wins += 1;
    // }

    //top and bottom collision
    // if(ball.y + 30 > canvas.height){
    //     ball.vy = -3;
    // } else if (ball.y - 30 < canvas.height - canvas.height){
    //     ball.vy = 3;
    // }

    //paddle collision
    // if(ball.x <= player1.right + 5 && ball.x >= player1.left && ball.y >= player1.top && ball.y <= player1.bottom)
    // {
    //     //first third/top part of paddle
    //     if(ball.y - 55 <= player1.y - player1.height / 6)
    //     {
    //         ball.vx = +3
    //         ball.vy = -3
    //     }
    //     //bottom part
    //     if(ball.y >= player1.bottom - 55)
    //     {
    //         ball.vx = +3
    //         ball.vy = +3
    //     } else 
    //         {
    //             ball.vx = 3
    //         }
        
    // }
    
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
    
    numberX = bulletIndex.length
    for (var i=0; i<bulletIndex.length; i++){
        // bulletIndex[i].drawProjectile();
        // console.log("index")
        shoot();
    }
    
 function shoot()
    {
        bulletIndex[i].drawProjectile();
        
        enemy.lastPosX = enemy.x;
        enemy.lastPosY = enemy.y;
        if (projectile.x < enemy.lastPosX)
        {
            projectile.x += projectile.vx;
        }
        else if (projectile.x > enemy.lastPosX){
            projectile.x -= projectile.vx;
        }
        if (projectile.y < enemy.lastPosY)
        {
            projectile.y += projectile.vy;
        }
        else if (projectile.y > enemy.lastPosY)
        {
            projectile.y -= projectile.vy;
        }
    }   


//out of bounds boxes
// function checkBorders1(){
//     if(player1.y + 151 >= canvas.height){
//         player1.y = canvas.height - 151;
//         // console.log(player1.lastPosY);
//     } else if (player1.y - 1 < canvas.height - canvas.height){
//         player1.y = canvas.height - canvas.height;
//         // console.log("b");
//     }
// }