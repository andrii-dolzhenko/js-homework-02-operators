console.log('JS #2. Homework. Operators, Math and Strings')

/*
 * #1
 */

var i = 0

console.log('Initial i:', i)
console.log('Prefix increment:', ++i)
console.log('Postfix increment:', i++)
console.log('Current i:', i)
console.log('Prefix decrement:', --i)
console.log('Postfix decrement:', i--)
console.log('Final i:', i)

/*
 * #2
 */

var myNum = 10
var myTest = 20

myTest += myNum
console.log('After +=:', myTest)

myTest -= 5
console.log('After -=:', myTest)

myTest *= 2
console.log('After *=:', myTest)

myTest /= myNum
console.log('After /=:', myTest)

myTest %= 3
console.log('After %=:', myTest)

/*
 * #3
 */

var myPi = Math.PI
var myRound = Math.round(89.279)
var myRandom = Math.random() * 10
var myPow = Math.pow(3, 5)

console.log('myPi:', myPi)
console.log('myRound:', myRound)
console.log('myRandom:', myRandom)
console.log('myPow:', myPow)

/*
 * #4
 */

var strObj = {
  str: 'Мама мила раму, рама мила маму'
}

strObj.length = strObj.str.length

console.log('strObj:', strObj)

/*
 * #5
 */

var isRamaPos = strObj.str.indexOf('рама')
var isRama = strObj.str.includes('рама')

console.log('isRamaPos:', isRamaPos)
console.log('isRama:', isRama)

/*
 * #6
 */

var strReplace = strObj.str.replace('мила', 'миє')

strReplace = strReplace.replace('рама', 'Рама')
strReplace = strReplace.replace('мила', 'тримає')

console.log('strReplace:', strReplace)

/*
 * #7
 */

var someStr = 'some STRING'
var upperStr = someStr.toUpperCase()
var lowerStr = someStr.toLowerCase()

console.log('someStr:', someStr)
console.log('upperStr:', upperStr)
console.log('lowerStr:', lowerStr)