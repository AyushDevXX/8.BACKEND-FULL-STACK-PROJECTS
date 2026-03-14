// const func = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("resolved....")
//         }, 3000);
//     })
// }

// const myfunc = async () => {
//     let result = await func()
//     console.log(result)
// }

// myfunc()


const func = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("resolved....")
        }, 3000);
    })
}

const myfunc = async () => {
    let result = await func()
    return result
}

// (async()=>{
//     console.log(await myfunc())
// })()

(async function main(){
    let r = await myfunc()
    console.log(r)
})()