console.log('hello');
let inputsForm=document.querySelectorAll('input')
const passwordInput = document.querySelector('input[name="password"]');
const passwordConfirmInput = document.querySelector('input[name="confirmPassword"]');
const emailInput = document.querySelector('input[name="email"]');
const submitBtn=document.querySelector('button[type="submit"]')
const createErrorMessage=(inputForm,errMessage)=>{
    let errorMessage=inputForm.parentElement.querySelector('.error-message')
    if(errorMessage)return
    let p=document.createElement('p')
    inputForm.classList.add('border-red-600')
    p.className='text-red-600'
    p.classList.add('error-message')
    p.textContent=errMessage
    inputForm.parentElement.appendChild(p)
}

const checkMatching=(passwordInput,passwordConfirmInput)=>{
    if(passwordInput.value&&passwordConfirmInput.value){
        if(passwordInput.value!==passwordConfirmInput.value){
            createErrorMessage(passwordConfirmInput,`Passwords you entered not match`)
            return false
        }
    }
    return true

}

const isValidEmail = (email) => {
    const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return pattern.test(email)
};

const removeMessage=(input)=>{
    input.parentElement.querySelector('.error-message')?.remove()
    input.classList.remove('border-red-600')
}

const addListenear=(item,eventname,callback)=>{
    item.addEventListener(eventname,callback)
}

addListenear(submitBtn,'click',(e)=>{
    e.preventDefault()
    let vaild=true
    inputsForm.forEach((inputForm)=>{
        let inputValue=inputForm.value.trim()
        if(inputValue==''){
            vaild=false
            createErrorMessage(inputForm,`Please, Enter ${inputForm.name.toLowerCase()} is required field.`)
        }
       
    })
    vaild=vaild && checkMatching(passwordInput,passwordConfirmInput)
    if(!isValidEmail(emailInput.value)){
        vaild=false
        createErrorMessage(emailInput,'Enter vaild email')
    }

    if(vaild){
        alert('hello')
    }
})

inputsForm.forEach((inputForm)=>{
    addListenear(inputForm,'input',()=>{
        if(inputForm.name=='email'){
            if(emailInput.value.trim() && isValidEmail(emailInput.value)){
                removeMessage(inputForm)
            }
        }
        else if(inputForm.name=='confirmPassword'){
            if(checkMatching(passwordInput,inputForm)){
                removeMessage(inputForm)
            }
        }else{
            removeMessage(inputForm)
        }
    })
})

inputsForm.forEach((inputForm)=>{
    addListenear(inputForm,'blur',()=>{
        let inputValue=inputForm.value.trim()
        if(inputValue==''){
            createErrorMessage(inputForm,`Please, Enter ${inputForm.name.toLowerCase()} is required field.`)
        }
    })
})