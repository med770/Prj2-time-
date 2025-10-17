

let container = document.querySelector('.container') ; 
let input = document.getElementById('Numb') ; 
let btn = document.querySelector('button') ; 




function main(){
       if (input.value < 2) {
            alert(' القيمة تكون أكبر من1  ') 
       } 
       else{
          input.style.border = 'none' ;  
          input.style.fontSize = 'xx-large' ;

          let num = setInterval( () => {
             let sec = input.value ;  
             if ( sec > 0) { 
                   input.value = sec - 1   ; 
             }
             else{
                clearInterval(num)
                alert('أنتهت الثواني')

             }      
               

          } , 1000 )
       }

    }


btn.addEventListener('click' , main)  

