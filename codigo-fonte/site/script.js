function redirecionarLogin(event) {
  event.preventDefault() // impede o comportamento padrão do link

  window.location.href = 'http://user.millenium.vps-kinghost.net/login'
}

// Function to expand the news card in the modal
function expandCard(card) {
  const content = card.innerHTML
  const modal = document.getElementById('newsModal')
  document.getElementById('modalContent').innerHTML = content
  modal.style.display = 'flex'
}

// Function to close the modal
function closeModal() {
  document.getElementById('newsModal').style.display = 'none'
}

// Close the modal if clicked outside of it
window.addEventListener('click', function (event) {
  const modal = document.getElementById('newsModal')
  if (event.target === modal) {
    closeModal()
  }
})

// Initialize AOS (Animate On Scroll)
AOS.init()

// Handle the form submission and send data to the backend
document
  .querySelector('.contact-form')
  .addEventListener('submit', async function (event) {
    event.preventDefault() // Prevent default form submission

    // Collect form data
    const nome = document.getElementById('name').value
    const email = document.getElementById('email').value
    const mensagem = document.getElementById('message').value

    // Prepare the data to be sent in the POST request
    const formData = {
      nome,
      email,
      mensagem
    }

    const backendUrl =
      window.location.hostname === '' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1'
        ? 'http://localhost:3000/api/contact/saveContact'
        : "https://millenium.vps-kinghost.net/api/contact/saveContact";

    try {
      // Send the POST request to the server
      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      // Handle the response from the server
      const data = await response.json()
      if (response.ok) {
        alert(
          'Sua mensagem foi enviada com sucesso. Nossa equipe responderá o mais breve possível.'
        )
        document.querySelector('.contact-form').reset() // Reset the form
      } else {
        alert(`Erro ao enviar mensagem: ${data.message}`)
      }
    } catch (error) {
      console.error('Erro ao enviar a requisição:', error)
      alert('Houve um erro ao enviar sua mensagem. Tente novamente mais tarde.')
    }
  })
