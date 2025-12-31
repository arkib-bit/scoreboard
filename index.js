let count1 = document.getElementById("par1")
let count2 = document.getElementById("par2")
let score1 = 0
let score2 = 0
function add(value, target)
{
    if(target == "par1")
    {
        score1+=value
        count1.textContent = score1
        console.log(count1)
    }
    else if(target == "par2")
    {
        score2+=value
        count2.textContent = score2
         console.log(count2)
    }
}