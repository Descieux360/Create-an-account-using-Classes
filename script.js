
const form = document.querySelector("form");

const username = document.getElementById("username");
const usernameContainer = document.getElementById("usernameContainer");

const password =  document.getElementById("password");
const passwordContainer = document.getElementById("passwordContainer");

const terms = document.getElementById("terms");
const termsContainer =  document.getElementById("termsContainer");


const confirmPassword = document.getElementById("confirmPassword");
const confirmPasswordContainer = document.getElementById("confirmPasswordContainer");

const age = document.getElementById("age");
const ageContainer = document.getElementById("ageContainer");

class Field {
     
   constructor(input, container, rules){
        this.input = input;
        this.container = container;
        this.rules = rules;
   } 

   validate (){
    let value = this.input.value.trim();

      if(this.input.required){
        if(this.rules.required && value === "" && this.input.type !== "checkbox"){
            this.showError("This field is required");
            return false;
        }
        if(this.input.type !== "checkbox" && value === ""){
            this.showError("This field is required");
            return false;
        }         
      }        
      if(this.input.type === 'checkbox' && this.input.checked === false){
         this.showError("you must accept terms");
         return false;
      }
      
      if(this.rules.minlengnth && value.length < this.rules.minlengnth){
        this.showError(`Must be at least ${this.rules.minlengnth} characters`);
        return false;
      }

      if(this.rules.match && value !== this.rules.match.value){
        this.showError("the password doesn't match");
        return false;
      }

      if(this.rules.pattern){
        if(this.rules.pattern.test(value)){
            this.showError("must contain at least one uppercase and a lowercase,a number and a special char(@,$,!,%,*,?,&)");
            return false;
        }
      }

      if(this.rules.isNumber){
        if(isNaN(value) || value < 18){
            this.showError("You must be atleast between 18 and 90 years old");
            return false;
        }
      }
    return true;
   }

   showError(message){
    let errorMessage = document.createElement("em");
    errorMessage.innerText = `${message}`;
    errorMessage.classList.add("error");
    this.container.appendChild(errorMessage);
   }

}

    const userNameField = new Field(username, usernameContainer, {
    required: true,
    minlengnth: 5
    });

    const userPasswordField = new Field(password, passwordContainer,{
        required : true,
        minlengnth: 8,
        pattern:/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    });
  
    const userConfirmPasswordField = new Field(confirmPassword, confirmPasswordContainer, {
        required : true,
        minlengnth : 8 ,
        pattern: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        match: password
    });

    const userAgeField = new Field(age, ageContainer, {
        required : true,
        minlengnth : 1,
        isNumber : true
    })

    const userTermsField = new Field(terms, termsContainer,{
        required: true,
        minlengnth: null
    });

    const fields = [
        userNameField,
        userPasswordField,
        userConfirmPasswordField,
        userAgeField,
        userTermsField
    ]

    function clearErrors(){
        document.querySelectorAll(".error").forEach((element) => element.remove());
    }

form.addEventListener("submit", (e)=>{
    let isValid =  true; 
    e.preventDefault();
    clearErrors();
    fields.forEach(
        (field) =>{
           if(!field.validate()) isValid = false
        } 
    );

    console.log(isValid);

    if(isValid){
        document.querySelector("#success").classList.remove("hidden");
        setTimeout(()=>{
            document.querySelector("#success").classList.add("hidden");            
        },4000);
        fields.forEach(
        (e) =>{
            let container = e.container;
            if(!(container.querySelector('#errorMsg')))
                e.input.value = '';
        } 
    );   
    }
    
});