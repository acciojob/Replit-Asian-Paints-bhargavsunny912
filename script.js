//your JS code here. If required.
 let nums=document.forms[0].num;
        let colors=document.forms[0].color;
        let submit=document.getElementById("change_button");
        let reset=document.getElementById("Reset");

        submit.addEventListener("click",(e)=>{
            e.preventDefault();
            for(let i=1;i<10;i++){
                document.getElementById(`grid-item${i}`).style.backgroundColor="transparent";
            }
            let target=document.getElementById(`grid-item${nums.value}`);
            target.style.backgroundColor=`${colors.value}`;
        })