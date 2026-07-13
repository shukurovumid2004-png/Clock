let hours = document.querySelector(".hours")
let minutes = document.querySelector(".minutes")


let h = document.querySelector(".h")
let m = document.querySelector(".m")
let s = document.querySelector(".s")


const clock = () => {

    let date = new Date()
    let hour = date.getHours()
    let minut = date.getMinutes()
    let secund = date.getSeconds()

    if(hour < 10){
        hours.textContent = `0${hour}`
    }else{
        hours.textContent = hour
    }

      if(minut < 10){
        minutes.textContent = `0${minut}`   

      }else{
        minutes.textContent = minut
      }

      
    hours.textContent = hour

    minutes.textContent = minut

    s.style.transform = `rotate(${secund * 6}deg)`
    m.style.transform = `rotate(${minut * 6}deg)`
    h.style.transform = `rotate(${hour * 30}deg)`

    setTimeout(() => {
        clock()
    }, 1000);


}
clock()