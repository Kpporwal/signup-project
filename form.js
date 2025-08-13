function checkPassword() 
       {
          let password = document.getElementById("pass").value;
          if(password.length==0)
          {
            document.getElementById("strength").innerText=" ";
          }
          else if(password.length<=4)
          {
            document.getElementById("strength").innerText="Weak Password";
            document.getElementById("strength").style.color="red";
          }
          else if(password.length>=5 && password.length<=8)
          {
            document.getElementById("strength").innerText="Good Password";
            document.getElementById("strength").style.color="blue";
          }
          else
          {
            document.getElementById("strength").innerText="Strong Password";
            document.getElementById("strength").style.color="green"
          }
        }
      function show_fn()
        {
        let d=document.getElementById("pass");
        let hideEye=document.getElementById("hide_eye")
        let showEye=document.getElementById("show_eye")

        d.type="text";
        hideEye.style.display='inline';
        showEye.style.display='none';
        }
      function hide_fn()
        {
        let d=document.getElementById("pass");
        let hideEye=document.getElementById("hide_eye")
        let showEye=document.getElementById("show_eye")

        d.type="password";
        hideEye.style.display='none';
        showEye.style.display='inline';
        }

        function confirmpass()
      {
          let pass=document.getElementById("pass").value;
          let confirm=document.getElementById("con-pass").value;

          if (confirm.length===0)
        {
          document.getElementById("con-msg").innerText=" ";
        }

        else if(pass !==confirm)
        {
          document.getElementById("con-msg").innerText="Password do not match";
          document.getElementById("con-msg").style.color="red";
        }
        
        else
        {
          document.getElementById("con-msg").innerText="Password match";
          document.getElementById("con-msg").style.color="green";
        }
      }
