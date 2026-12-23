module.exports = {
  content: ['./index.html'],
  theme: { extend: {
    fontFamily: { body: ['Nunito','system-ui','sans-serif'], pixel: ['"Pixelify Sans"','sans-serif'], arcade: ['"Press Start 2P"','monospace'] },
    colors: { ink:'#4a3228', paper:'#fbf1e6', rose:'#a8335f', pinkbg:'#fbdbe2', lilac:'#f6dde3', sky:'#f3e1cc', butter:'#f5e3c3', mint:'#ead9c2', grass:'#e2c9a4', muted:'#6e5446' },
    boxShadow: { px: '0 -4px 0 0 #4a3228, 0 4px 0 0 #4a3228, -4px 0 0 0 #4a3228, 4px 0 0 0 #4a3228, 0 8px 0 0 rgba(74,50,40,.18)' },
    keyframes: { fall: { from:{transform:'translate(0,-60px) rotate(0deg)'}, to:{transform:'translate(-90px,620px) rotate(220deg)'} }, bob: { from:{transform:'translateY(0)'}, to:{transform:'translateY(-6px)'} } },
    animation: { fall:'fall 9s linear infinite', bob:'bob 1.6s steps(2) infinite alternate' },
  } },
};
