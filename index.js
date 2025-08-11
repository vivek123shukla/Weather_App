let inps=document.getElementById('inp');
let btns=document.getElementById('btn');
let temp=document.getElementById('temp');
let hums=document.getElementById('hum');
let wins=document.getElementById('win');
let vals="";
btns.addEventListener('click',()=>{
     vals=inps.value;
     keys(vals);
     
})
async function keys(city){
    let apikey="321765f15a2648129c8110020251802";
    let url=await fetch(`https://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}&aqi=no`);
    let res=await url.json();
    console.log(res);
    
    temp.innerHTML=`${res.current.temp_c}<sup>'</sup>`
    hums.innerHTML=`Humidity:${res.current.humidity}`;
    wins.innerHTML=`Wind:${res.current.wind_kph}kph`;
    
}