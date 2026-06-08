const toggleButton = document.getElementById("theme-toggle");

if(localStorage.getItem("theme") === "dark")
{
    document.body.classList.add("dark-mode");

    if(toggleButton){
        toggleButton.innerHTML = "☀️ Light Mode";
    }
}

if(toggleButton){

    toggleButton.addEventListener("click", function(){

        document.body.classList.toggle("dark-mode");

        if(document.body.classList.contains("dark-mode"))
        {
            localStorage.setItem("theme","dark");
            toggleButton.innerHTML = "☀️ Light Mode";
        }
        else
        {
            localStorage.setItem("theme","light");
            toggleButton.innerHTML = "🌙 Dark Mode";
        }

    });

}