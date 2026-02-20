const mineflayer = require('mineflayer');

function createBot(){
    const bot = mineflayer.createBot({
    host : 'SERVER_IP',
    port : 25565,
     username : 'Bot',
     verion : false
    })

bot.on('login',() => {
    console.log("Bot is online")
})

bot.on('end',() => {
    console.log("Bot is offline")
    setTimeout(() => {
        require('./main.js')
        
    },5000)
})

setInterval(() => {
    if(bot && bot.player){
        bot.setControlState('jump', true)
    setTimeout(() =>
        bot.setControlState('jump', false),500)
    }

}, 6000)
}

createBot()
