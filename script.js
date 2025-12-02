// without jquery

// document.getElementById('fetch-button').addEventListener('click', function() {
//             // Membuat objek XMLHttpRequest
//             var xhttp = new XMLHttpRequest();

//             // Menentukan fungsi yang akan dipanggil saat respons diterima
//             xhttp.onreadystatechange = function() {
//                 if (this.readyState == 4 && this.status == 200) {
//                     var response = JSON.parse(this.responseText);
//                     var card = response.data[0];
//                     console.log(response);
//                     console.log(card);
                    
//                     var cardInfoDiv = document.getElementById('card-info');
//                     cardInfoDiv.innerHTML = `
//                         <h2>${card.name}</h2>
//                         <img src="${card.card_images[0].image_url}" alt="${card.name}">
//                         <p><strong>Type:</strong> ${card.type}</p>
//                         <p><strong>Race:</strong> ${card.race}</p>
//                         <p><strong>Attribute:</strong> ${card.attribute}</p>
//                         <p><strong>Level:</strong> ${card.level}</p>
//                         <p><strong>ATK:</strong> ${card.atk}</p>
//                         <p><strong>DEF:</strong> ${card.def}</p>
//                         <p><strong>Description:</strong> ${card.desc}</p>
//                     `;
//                 }
//             };

//             // Menginisiasi permintaan GET ke server
//             xhttp.open("GET", "https://db.ygoprodeck.com/api/v7/cardinfo.php?name=Dark%20Magician", true);

//             // Mengirim permintaan
//             xhttp.send();
//         });


// with jquery

$(document).ready(function() {
    $('#fetch-button').click(function() {
        $.ajax({
            url: "https://db.ygoprodeck.com/api/v7/cardinfo.php?name=Dark%20Magician",
            type: "GET",
            success: function(response) {
                var card = response.data[0];
                var cardInfoDiv = $('#card-info');
                cardInfoDiv.html(`
                    <h2>${card.name}</h2>
                    <img src="${card.card_images[0].image_url}" alt="${card.name}">
                    <p><strong>Type:</strong> ${card.type}</p>
                    <p><strong>Race:</strong> ${card.race}</p>
                    <p><strong>Attribute:</strong> ${card.attribute}</p>
                    <p><strong>Level:</strong> ${card.level}</p>
                    <p><strong>ATK:</strong> ${card.atk}</p>
                    <p><strong>DEF:</strong> ${card.def}</p>
                    <p><strong>Description:</strong> ${card.desc}</p>
                `);
            console.log(card)
            },
            error: function() {
                alert("Error fetching card information.");
            }
        });
    });
});