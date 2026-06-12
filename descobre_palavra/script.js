function trocar (){

    palavra = document.getElementById("palavra").value


    document.getElementById("resultado").innerHTML = palavra 

    document.getElementById("resultado2").innerHTML = palavra

    document.getElementById("resultado3").innerHTML = palavra

    document.getElementById("resultado4").innerHTML = palavra

    document.getElementById("resultado5").innerHTML =  palavra

    document.getElementById("resultado6").innerHTML = palavra

    document.getElementById("resultado7").innerHTML = palavra






}

function trocar2 (){

    var palavra = document.getElementsByTagName("strong"); //gerou um array

    var nova_palavra = document.getElementById("palavra").value

    console.log(palavra [0].innerHTML)

   /* palavra[0].innerHTML = nova_palavra
    palavra[1].innerHTML = nova_palavra
    palavra[2].innerHTML = nova_palavra
    palavra[3].innerHTML = nova_palavra
    palavra[4].innerHTML = nova_palavra
    palavra[5].innerHTML = nova_palavra
    palavra[6].innerHTML = nova_palavra

*/

    alert(palavra.length)


    for(i=0;i<palavra.length;i++){
      palavra[i].innerHTML = nova_palavra
    }

}