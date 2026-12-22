const authorForm = document.getElementById('authorForm');
const issueBookForm = document.getElementById('issueBookForm');
const returnBookForm = document.getElementById('returnBookForm');
const bookForm = document.getElementById('bookForm');
const memberForm = document.getElementById('memberForm');
const booksTableTbody = document.querySelector('#booksTable tbody');
const membersTableBody = document.querySelector('#membersTableBody');
const borrowingTableBody = document.querySelector('#borrowingTableBody');


const issueMemberDD = document.getElementById('issueMember');
const issueBookDD = document.getElementById('issueBook');

const memberNameInput = document.querySelector('#memberName');
const memberEmailInput = document.querySelector('#memberEmail');
const memberPhoneInput = document.querySelector('#memberPhone');
const memberAddressInput = document.querySelector('#memberAddress');


const bookTitleInput = document.getElementById('bookTitle');
const bookAuthorInput = document.getElementById('bookAuthor');
const bookCopiesInput = document.getElementById('bookCopies');

const authorNameInput = document.getElementById('authorName');
const authorEmailInput = document.getElementById('authorEmail');
const authorCountryInput = document.getElementById('authorCountry');


const issueMemberDDD = document.querySelector("#issueMember")
const issueBookDDD = document.querySelector("#issueBook")
const issueDateInput = document.querySelector("#issueDate")
const dueDateInput = document.querySelector("#dueDate")


const authorDD = document.getElementById('bookAuthor');
const authorEndpoint = 'http://localhost:3000/authors';
const bookEndpoint = 'http://localhost:3000/books';
const memberpoint = 'http://localhost:3000/members';
const borrowingEndpoint = 'http://localhost:3000/borrowings';

authorForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = {
        name: authorNameInput.value,
        email: authorEmailInput.value,
        country: authorCountryInput.value
    };
    fetch(authorEndpoint, {
        method: 'POST',
        headers: {  
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)  
    }).then(res => {
        return res.json()
    }).then(data => {
        console.log(data);
        alert(data.message);
        authorForm.reset();
    })


})


const setAuthorDD = async () => {
    authorDD.innerHTML = '<option value="">Select</option>';
    fetch(authorEndpoint+`/authorNames`).then(res => {
        return res.json()
    }).then(datas => {
        datas.forEach(data => {
        authorDD.innerHTML += `<option value="${data._id}">${data.name}</option>`
        })
    })

}

setAuthorDD()

// ################## Books


bookForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = {
        title: bookTitleInput.value,
        authorId: bookAuthorInput.value,
        totalCopies: bookCopiesInput.value,
        availableCopies: bookCopiesInput.value
    };
        fetch(bookEndpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)}).then(res => {
        return res.json()
    }).then(data => {
        console.log(data);
        alert(data.message);
        bookForm.reset();
        getAllBooks()
    })

})


getAllBooks = () => {
        booksTableTbody.innerHTML = ''; 
    fetch(bookEndpoint).then(res => {
        return res.json()
    }).then(datas => {
        datas.forEach(data => {
            booksTableTbody.innerHTML += `
            <tr id="${data._id}">
                                 <td>${data.title}</td>
                                <td>${data.authorId.name}</td>
                                 <td>${data.totalCopies}</td>
                                <td>${data.availableCopies}</td>
                                <td class="action-buttons">
                                    <button class="icon-btn btn-delete" onClick=deleteBook('${data._id}')>
                                        <i class="fa-solid fa-trash"></i>
                                    </button>

                                </td>
                            </tr>
            `
        })

    })
}

getAllBooks()


deleteBook = (bookId) => {
    fetch(bookEndpoint+`/${bookId}`, {
        method: 'DELETE'
    }).then(res => {
        return res.json()
    }).then(data => {
        console.log(data);
        alert(data.message);
        getAllBooks()
    })
}


// ############################ Members

memberForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    formData = {
        name: memberNameInput.value,
        email: memberEmailInput.value,
        phone: memberPhoneInput.value,
        address: memberAddressInput.value
    }
    fetch(memberpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)  
    }).then(res => {
        return res.json()
    }).then(data => {
        console.log(data);
        alert(data.message);
        memberForm.reset();
        getAllMembers()
    })

})


getAllMembers = () => {
    membersTableBody.innerHTML = '';
    fetch(memberpoint).then(res => {
        return res.json()
    }).then(datas => {
        datas.forEach(data => {
            membersTableBody.innerHTML += `
            <tr id="${data._id}">
                <td>${data.name}</td>
                <td>${data.email}</td>
                <td>${data.phone}</td> 
                <td class="action-buttons"> 
                                 
                                    <button class="icon-btn btn-delete" onClick=deleteMember('${data._id}') title="Delete" >
                                        <i class="fa-solid fa-trash"></i>
                                    </button>

                                </td>
            </tr>
            `
        })
    })
}

getAllMembers()


deleteMember = (memberId) => {
    fetch(memberpoint+`/${memberId}`, {
        method: 'DELETE'
    }).then(res => {
        return res.json()
    }).then(data => {
        console.log(data);
        alert(data.message);
        getAllMembers()
    })
}



populateIssueBookDD = () => {
    issueMemberDD.innerHTML = '<option value="">Select</option>';
    issueBookDD.innerHTML = '<option value="">Select</option>';
    fetch(borrowingEndpoint+`/getAllmembers`).then(res => {return res.json()})
    .then(datas => {
        datas.forEach(data => {
            issueMemberDD.innerHTML += `<option value="${data._id}">${data.name}</option>`
        })
    })

      fetch(borrowingEndpoint+`/getAllBooks`).then(res => {return res.json()})
    .then(datas => {
                datas.forEach(data => {
            issueBookDD.innerHTML += `<option value="${data._id}">${data.title}</option>`
        })
    })
    
}

populateIssueBookDD()

 

issueBookForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = {
        memberId: issueMemberDDD.value,
        bookId: issueBookDDD.value,
        issueDate: issueDateInput.value,
        dueDate: dueDateInput.value
     };
     fetch(borrowingEndpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
     }).then(res => {
        return res.json()
     }).then(data => {
        console.log(data);
        alert(data.message);
        issueBookForm.reset();
        getAllBorrowings()
        getAllBooks()
        populateIssueBookDD()
     })

}) 


getAllBorrowings = () => {
    borrowingTableBody.innerHTML = '';
    fetch(borrowingEndpoint).then(res => {return res.json()})
    .then(datas => {
        datas.forEach(data => {
            borrowingTableBody.innerHTML += `
            <tr id="${data._id}">
                <td>${data.memberId.name}</td>
                <td>${data.bookId.title}</td>
                <td>${new Date(data.issueDate).toLocaleDateString()}</td>
                <td>${new Date(data.dueDate).toLocaleDateString()}</td>
                <td>${data.returnDate ? new Date(data.returnDate).toLocaleDateString() : 'Not Returned'}</td>
              <td>
    ${
        data.status === "issued"
            ? 
            `<span class="status status-issued">Issued</span>`
            : 
            `<span class="status status-returned">Returned</span>`
            }
        </td>
            </tr>
            `
        })
    })
}

getAllBorrowings()



loadIssuedMemberNames = () => {
    document.querySelector("#returnMember").innerHTML = '';
fetch(borrowingEndpoint+`/issuedMember`).then(res => {return res.json()}).then(datas => {
    datas.forEach(data => {
        document.querySelector("#returnMember").innerHTML += `
        <option value="${data.memberId._id}">${data.memberId.name}</option>
        `
    })
})

}
loadIssuedMemberNames()


document.querySelector("#returnMember").addEventListener('change', (event) => {
     document.querySelector("#borrowedBook").innerHTML = '';
        const memberId = event.target.value;

    fetch(borrowingEndpoint+`/books/${memberId}`).then(res => {return res.json()}).then(datas => {
        console.log(datas);
              datas.forEach(data => {
                 document.querySelector("#borrowedBook").innerHTML += `
        <option value="${data.bookId._id}" data-borrowid="${data._id}">${data.bookId.title}</option>
        `
              })
     })
})



returnBookForm.addEventListener('submit', async (event) => {
    event.preventDefault();
 
  


    const selectedOption = document.querySelector("#borrowedBook").selectedOptions[0];

const borrowedID = selectedOption.dataset.borrowid;

const formData = {
    bookId: selectedOption.value,
    returnDate: document.querySelector("#returnDate").value
};



    fetch(borrowingEndpoint+`/${borrowedID}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)  
    }).then(res => {
        return res.json()
    }).then(data => {
        console.log(data);
        alert(data.message);
        returnBookForm.reset();
        getAllBorrowings()
        getAllBooks()
        loadIssuedMemberNames()
    })

})




const loadDashboardStats = () => {

    fetch("http://localhost:3000/dashboard")
        .then(res => res.json())
        .then(data => {

            console.log(data);

            document.querySelector("#totalBooks").textContent =
                data.totalBooks;

            document.querySelector("#totalMembers").textContent =
                data.totalMembers;

            document.querySelector("#booksIssued").textContent =
                data.totalBooksIssued;

        })
        .catch(error => {
            console.error("Error loading dashboard stats:", error);
        });
};

loadDashboardStats();