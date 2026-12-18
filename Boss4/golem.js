var canvas = document.getElementById("myCanvas");
var pen = canvas.getContext("2d");

var eliminations = 0;

var timer;
var timeCount = 0;
var shotTimer;

var interval = 1000/60;
var shotInterval = 1000/60;

timer = setInterval(animate, interval);
shotTimer = setInterval(shoot, shotInterval);


var ifGoLeft = true;
var ifGoRight = true;
var ifGoUp = true;
var ifGoDown = true;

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
        this.top = player.y - 5
        this.right = player.x + 5
        this.left = player.x - 5
        this.bottom = player.y + 5
    }

    drawEnemy(){
        this.color = "red"
        this.pen.fillStyle = this.color;
        this.pen.fillRect(this.x, this.y, this.width, this.height);
        this.hitPoints = 2;
        this.vx = 0.2;
        this.vy = 0.2;
        this.aggro = true;
        this.top = enemy.y
        this.right = enemy.x + enemy.width
        this.left = enemy.x
        this.bottom = enemy.y + enemy.height
    }

    drawProjectile(){
        this.pen.beginPath();
        this.color = "black"
        this.pen.arc(this.x, this.y, 15, 0, Math.PI *2);
        this.pen.fillStyle = this.color;
        this.pen.fill();
        this.pen.closePath();
        this.hitPoints = 1;
        // this.vx = 1;
        // this.vy = 1;
    }
}

var player = new GameObject(canvas, pen);
var enemy = new GameObject(canvas, pen);
var projectile = new GameObject(canvas, pen);
var bulletIndex = [];
var numberOfProjectiles = 5;

for (var i=0; i < numberOfProjectiles; i++){
    bulletIndex[i] = new GameObject(canvas, pen);
}

player.x = canvas.width/2;
enemy.x = 500
enemy.y = 300

projectile.x = player.x;
projectile.y = player.y;
function animate(){
    pen.clearRect(0, 0, canvas.width, canvas.height);
    
//  <essential mechanics>
    
    //paddle collision
    if(enemy.x <= player.right && enemy.x >= player.left && enemy.y >= player.top && enemy.y <= player.bottom)
    {
        //first third/top part of paddle
        // if(ball.y - 55 <= player1.y - player1.height / 6)
        // {
        //     ball.vx = +3
        //     ball.vy = -3
        // }
        //bottom part
        // if(ball.y >= player1.bottom - 55)
        // {
        //     ball.vx = +3
        //     ball.vy = +3
        // } else 
        //     {
        //         ball.vx = 3
        //     }
        console.log("die")
    }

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
    // player.lastPosX = player.x;
    // player.lastPosY = player.y;
    // projectile.x = player.lastPosX;
    // projectile.y = player.lastPosY;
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
    pen.fillStyle = "black";
    pen.font = "20px arial";
    timeCount++;
    pen.fillText(`Time: ${timeCount/100}`, 25, 25);
    // pen.fillText(`Eliminations: ${}`, 360, 25);
    
    //game objects
    player.drawPlayer();
    enemy.drawEnemy();
    projectile.drawProjectile();
    

    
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
    checkBorders();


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


}
    
    numberX = bulletIndex.length
    for (var i=0; i<bulletIndex.length; i++){
        
        // bulletIndex[i].drawProjectile();
        // console.log("index")
        enemy.lastPosX = enemy.x;
        enemy.lastPosY = enemy.y;

        player.lastPosX = player.x;
        player.lastPosY = player.y;

        shoot();
    }
    

 function shoot()
    {
        // bulletIndex[i].drawProjectile();
        // console.log("tap");

        // projectile.drawProjectile();
        
        // enemy.lastPosX = enemy.x;
        // enemy.lastPosY = enemy.y;
        if (projectile.x <= canvas.width && projectile.x >= canvas.width/canvas.width && projectile.y <= canvas.height && projectile.y >= canvas.height/canvas.height)
        {
            if (!(projectile.x <= enemy.right && projectile.x >= enemy.left && projectile.y >= enemy.top && projectile.y <= enemy.bottom))
            {
                if (projectile.x < enemy.lastPosX)
                {
                    ifGoRight = true;
                    ifGoLeft = false;
                }
                if (projectile.x > enemy.lastPosX){
                    ifGoLeft = true;
                    ifGoRight = false;
                }
                if (projectile.y < enemy.lastPosY)
                {
                    ifGoDown = true;
                    ifGoUp = false;
                }
                if (projectile.y > enemy.lastPosY)
                {
                    ifGoUp = true;
                    ifGoDown = false;
                }

                
                if (ifGoLeft == true){
                    goLeft();
                } 
                if (ifGoRight == true){
                    goRight();
                } 
                if (ifGoUp == true){
                    goUp();
                } 
                if (ifGoDown == true){
                    goDown();
                } 
                
                // if (projectile.x <= enemy.right && projectile.x >= enemy.left && projectile.y >= enemy.top && projectile.y <= enemy.bottom)
                //     {

                //     console.log("kill both proj and enemy")
                //     }
                // else 
                // {
                    // console.log(projectile.y, enemy.lastPosY)
                if (projectile.y == enemy.lastPosY && projectile.x == enemy.lastPosX)
                {
                    // projectile.x += projectile.vx;
                    // console.log("you are not");
                    if (enemy.lastPosX < canvas.width/2)
                    {
                        // console.log("joa")
                        enemy.lastPosX = enemy.lastPosX * -2;
                    }
                    else if (enemy.lastPosX > canvas.width/2)
                    {
                        // console.log("combom")
                        enemy.lastPosX = enemy.lastPosX * 2;

                    }
                    if (enemy.lastPosY < canvas.height/2)
                    {
                        // console.log("thad")
                        enemy.lastPosY = enemy.lastPosY * -2;

                    }
                    else if (enemy.lastPosY > canvas.height/2)
                    {
                        // console.log("niche")
                        enemy.lastPosY = enemy.lastPosY * 2;
                    }
                    // else
                    // {
                    //     // console.log("dire");
                    // }
                }
                    // if (projectile.x == enemy.lastPosX){
                    //     projectile.x -= projectile.vx;
                    //     console.log("you are not")
                    // }
                    // if (projectile.y == enemy.lastPosY)
                    // {
                    //     projectile.y += projectile.vy;
                    //     console.log("you are not")
                    // }
                    // if (projectile.y == enemy.lastPosY)
                    // {
                    //     projectile.y -= projectile.vy;
                    //     console.log("you are not")
                    // }
                    // console.log("you are not")
                // }
            }
            else
            {
                console.log("is kil")
            }
        } 
        else if (!(projectile.x <= canvas.width && projectile.x >= canvas.width/canvas.width && projectile.y <= canvas.height && projectile.y >= canvas.height/canvas.height))
            {
                console.log("log")
                bulletIndex.pop()
                
            } 
    } 

function goLeft()
{
    projectile.x += -projectile.vx;
}
function goRight()
{
    projectile.x += projectile.vx;
}
function goUp()
{
    projectile.y += -projectile.vy;
}
function goDown()
{
    projectile.y += projectile.vy;
}

//out of bounds boxes
function checkBorders(){
    if(player.y - 20 >= canvas.height){
        player.y = canvas.height - canvas.height;;
    } else if (player.y + 20 < canvas.height - canvas.height){
        player.y = canvas.height;
        // console.log("b");
    }
      else if (player.x - 20 >= canvas.width){
        player.x = canvas.width - canvas.width;
    }
      else if (player.x + 20 < canvas.height - canvas.height){
        player.x = canvas.width;
    }
}

