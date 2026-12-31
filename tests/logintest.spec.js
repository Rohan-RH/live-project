
test.only('Verify login with valid credentials',async({page})=>{const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const lp = new loginpage(page)
    await lp.navigatetoapplication()
    await lp.logindata(usernamevalue,passwordvalue)
    await lp.verifyinventarypageassertion()
       })

test('Verify login with invalid username and valid password',async({page})=>{
    const usernamevalue=data.invalidusername
    const passwordvalue=data.inavlidpassword
    const lp=new loginpage(page)
    await lp.navigatetoapplication()
    await lp.logindata(usernamevalue,passwordvalue)
   await lp.invalidassertion()
})

test('Verify login with valid username and invalid password',async({page})=>{
const usernamevalue=data.invalidusername
    const passwordvalue=data.validpassword
    const lp=new loginpage(page)
    await lp.navigatetoapplication()
    await lp.logindata(usernamevalue,passwordvalue)
await lp.invalidassertion()
})

test('Verify login with invalid username and invalid password',async({page})=>{

const usernamevalue=data.validusername
    const passwordvalue=data.inavlidpassword
    const lp=new loginpage(page)
    await lp.navigatetoapplication()
    await lp.logindata(usernamevalue,passwordvalue)
 await lp.invalidassertion()
})















