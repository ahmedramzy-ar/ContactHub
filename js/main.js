var Button=document.querySelectorAll('.btn');
// console.log(Button);

var NameInput=document.getElementById('contactName');
var PhoneInput=document.getElementById('contactPhone');
var EmailInput=document.getElementById('contactEmail');
var AddressInput=document.getElementById('contactAddress');
var GroupInput=document.getElementById('contactGroup');
var SearchInput=document.getElementById('_Input');
var AllInformationPerson=[];
var GlobalIndex;
if(localStorage.getItem('AllInformationPerson')!=null)
{
    AllInformationPerson=JSON.parse(localStorage.getItem('AllInformationPerson'));
    DisplayInformationcontact();
}
function showMessageModal(title, message, type)
{
    var msgIcon=document.getElementById('msgIcon');
    var msgTitle=document.getElementById('msgTitle');
    var msgText=document.getElementById('msgText');

    msgTitle.innerText=title;
    msgText.innerText=message;

    if(type=="success")
    {
        msgIcon.innerHTML='<i class="fa-solid fa-circle-check text-success"></i>';
    }
    else
    {
        msgIcon.innerHTML='<i class="fa-solid fa-circle-xmark text-danger"></i>';
    }

    var msgModal=new bootstrap.Modal(document.getElementById('messageModal'));
    msgModal.show();
}
function ReadInformationContact()
{
    var Person =
    {
        name: NameInput.value,
        phone: PhoneInput.value,
        email: EmailInput.value,
        address: AddressInput.value,
        group: GroupInput.value
    }

    if(validationName() && validationPhone() && validationEmail())
    {
        AllInformationPerson.push(Person);
        localStorage.setItem('AllInformationPerson', JSON.stringify(AllInformationPerson));
        DisplayInformationcontact();
        Clear();

        var addModalEl = document.getElementById('addContactModal');
        var addModal = bootstrap.Modal.getInstance(addModalEl);
        if(addModal)
        {
            addModal.hide();
        }

        showMessageModal("Success", "Added......", "success");
    }
    else
    {
        var errorMsg = "";
        if(validationName() == false)
        {
            errorMsg += "Name Error\n";
        }
        if(validationPhone() == false)
        {
            errorMsg += "Phone Error\n";
        }
        if(validationEmail() == false)
        {
            errorMsg += "Email Error\n";
        }
        showMessageModal("Error", errorMsg, "error");
        return false;
    }
}

function DisplayInformationcontact()
{
    var cartoona = "";
    for(var i = 0; i < AllInformationPerson.length; i++)
    {
        cartoona += `
        <div class="contact-card">
            <div class="contact-body">
                <div class="contact-header">
                    <div class="avatar">${AllInformationPerson[i].name.slice(0,2).toUpperCase()}</div>
                    <div class="header-info">
                        <h3 class="contact-name">${AllInformationPerson[i].name}</h3>
                        <div class="info-row phone-row">
                            <span class="icon-box blue-bg">
                                <i class="fa-solid fa-phone"></i>
                            </span>
                            <span class="info-text">${AllInformationPerson[i].phone}</span>
                        </div>
                    </div>
                </div>

                <div class="contact-details">
                    <div class="info-row">
                        <span class="icon-box purple-bg">
                            <i class="fa-solid fa-envelope"></i>
                        </span>
                        <span class="info-text">${AllInformationPerson[i].email}</span>
                    </div>

                    <div class="info-row">
                        <span class="icon-box green-bg">
                            <i class="fa-solid fa-location-dot"></i>
                        </span>
                        <span class="info-text">${AllInformationPerson[i].address}</span>
                    </div>
                </div>

                <span class="tag-badge">${AllInformationPerson[i].group}</span>
            </div>

            <div class="contact-footer">
                <div class="footer-left">
                    <button class="action-btn green-bg" title="Call">
                        <i class="fa-solid fa-phone"></i>
                    </button>
                    <button class="action-btn purple-bg" title="Email">
                        <i class="fa-solid fa-envelope"></i>
                    </button>
                </div>

                <div class="footer-right">
                    <button class="icon-btn" title="Favorite">
                        <i class="fa-regular fa-star"></i>
                    </button>
                    <button class="icon-btn" title="Emergency">
                        <i class="fa-regular fa-heart"></i>
                    </button>
                    <button onclick="EditInformaionPerson(${i})" class="icon-btn" title="Edit">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button onclick="deleteInformationPerson(${i})" class="icon-btn" title="Delete">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
        `;
    }

    document.getElementById('_Contact_Card').innerHTML = cartoona;
    GetTotal();
}
function deleteInformationPerson(index)
{
    AllInformationPerson.splice(index,1);
    localStorage.setItem('AllInformationPerson',JSON.stringify(AllInformationPerson));
    DisplayInformationcontact();
}

function EditInformaionPerson(index)
{
    GlobalIndex=index;
    NameInput.value=AllInformationPerson[index].name;
    PhoneInput.value=AllInformationPerson[index].phone;
    EmailInput.value=AllInformationPerson[index].email;
    AddressInput.value=AllInformationPerson[index].address;
    GroupInput.value=AllInformationPerson[index].group;

    var addModalEl = document.getElementById('addContactModal');
    var addModal = new bootstrap.Modal(addModalEl);
    addModal.show();
    document.getElementById('addContactModalLabel').innerHTML="Edit Information Contact";
    document.getElementById('saveContactBtn').classList.add('d-none');
    document.getElementById('UpdateContactBtn').classList.remove('d-none');
}
function Update()
{
   if(validationName()&&validationPhone()&&validationEmail())
   {
       AllInformationPerson[GlobalIndex].name=NameInput.value;
       AllInformationPerson[GlobalIndex].phone=PhoneInput.value;
       AllInformationPerson[GlobalIndex].email=EmailInput.value;
       AllInformationPerson[GlobalIndex].address=AddressInput.value;
       AllInformationPerson[GlobalIndex].group=GroupInput.value;

      var addModalEl = document.getElementById('addContactModal');
      var addModal = bootstrap.Modal.getInstance(addModalEl);
          if(addModal)
          {
              addModal.hide();
          }

        showMessageModal("Updated", "Contact Updated Successfully!", "success");
        localStorage.setItem('AllInformationPerson',JSON.stringify(AllInformationPerson));
        DisplayInformationcontact();  
        Clear();

        document.getElementById('addContactModalLabel').innerHTML = "Add New Contact";
        document.getElementById('saveContactBtn').classList.remove('d-none');
        document.getElementById('UpdateContactBtn').classList.add('d-none');
   }
   else
    {
        var errorMsg = "";
        if(validationName() == false)
        {
            errorMsg += "Name Error\n";
        }
        if(validationPhone() == false)
        {
            errorMsg += "Phone Error\n";
        }
        if(validationEmail() == false)
        {
            errorMsg += "Email Error\n";
        }
        showMessageModal("Error", errorMsg, "error");
    }
}
function Clear()
{
    NameInput.value="";
    PhoneInput.value="";
    EmailInput.value="";
    AddressInput.value="";
    GroupInput.value="Friends";
}
function validationName()
{
    var NameRegex=/^[A-Z]{1}[a-z]{2,15}$/;
    return NameRegex.test(NameInput.value);
}

function validationEmail()
{
    var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(EmailInput.value);
}

function validationPhone()
{
    var phoneRegex = /^01[0125][0-9]{8}$/;
    return phoneRegex.test(PhoneInput.value);
}
function GetTotal()
{
    var A = JSON.parse(localStorage.getItem('AllInformationPerson')) || [];
    document.getElementById('_Total').innerHTML = A.length;
}
function search()
{
    var term=SearchInput.value;
    var cartoona="";
    for(var i=0;i<AllInformationPerson.length;i++)
    {
      if (
              AllInformationPerson[i].name.toLowerCase().includes(term.toLowerCase()) ||
              AllInformationPerson[i].phone.includes(term) ||
              AllInformationPerson[i].email.toLowerCase().includes(term.toLowerCase())
         )
        {
            cartoona+=`
                <div class="contact-card">
            <div class="contact-body">
                <div class="contact-header">
                    <div class="avatar">${AllInformationPerson[i].name.slice(0,2).toUpperCase()}</div>
                    <div class="header-info">
                        <h3 class="contact-name">${AllInformationPerson[i].name}</h3>
                        <div class="info-row phone-row">
                            <span class="icon-box blue-bg">
                                <i class="fa-solid fa-phone"></i>
                            </span>
                            <span class="info-text">${AllInformationPerson[i].phone}</span>
                        </div>
                    </div>
                </div>

                <div class="contact-details">
                    <div class="info-row">
                        <span class="icon-box purple-bg">
                            <i class="fa-solid fa-envelope"></i>
                        </span>
                        <span class="info-text">${AllInformationPerson[i].email}</span>
                    </div>

                    <div class="info-row">
                        <span class="icon-box green-bg">
                            <i class="fa-solid fa-location-dot"></i>
                        </span>
                        <span class="info-text">${AllInformationPerson[i].address}</span>
                    </div>
                </div>

                <span class="tag-badge">${AllInformationPerson[i].group}</span>
            </div>

            <div class="contact-footer">
                <div class="footer-left">
                    <button class="action-btn green-bg" title="Call">
                        <i class="fa-solid fa-phone"></i>
                    </button>
                    <button class="action-btn purple-bg" title="Email">
                        <i class="fa-solid fa-envelope"></i>
                    </button>
                </div>

                <div class="footer-right">
                    <button class="icon-btn" title="Favorite">
                        <i class="fa-regular fa-star"></i>
                    </button>
                    <button class="icon-btn" title="Emergency">
                        <i class="fa-regular fa-heart"></i>
                    </button>
                    <button onclick="EditInformaionPerson(${i})" class="icon-btn" title="Edit">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button onclick="deleteInformationPerson(${i})" class="icon-btn" title="Delete">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>`
        }
    }
    document.getElementById('_Contact_Card').innerHTML = cartoona;
}