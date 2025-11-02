// Import the reviews array from your .mjs file
import { reviews } from "./myreviews.mjs";

// Select where the reviews will appear
const htmlEl = document.querySelector('#reviewsHere');

// Clear out any existing content (optional)
htmlEl.innerHTML = "";

// Loop through each review and create a box
reviews.forEach((r) => {
  // Create the review container
  const rSection = document.createElement('section');
  rSection.className = "p-4 border border-mygray-40 rounded bg-mygray-5 mb-4 shadow-sm";

  // Reviewer name
  const theName = document.createElement('h2');
  theName.className = "text-2xl text-margarine mb-2";
  theName.textContent = r.reviewer;

  // Stars (rating)
  const theStars = document.createElement('div');
  theStars.className = "flex mb-2";
  for (let i = 0; i < 5; i++) {
    const starImage = document.createElement('img');
    starImage.src = i < r.rating ? "starColor.svg" : "starGray.svg";
    starImage.alt = i < r.rating ? "filled star" : "empty star";
    starImage.className = "w-4 mr-1";
    theStars.appendChild(starImage);
  }

  // Comment
  const theComment = document.createElement('p');
  theComment.textContent = r.comment;
  theComment.className = "text-mygray-80 font-margarine";

  // Add all elements into the review section
  rSection.appendChild(theName);
  rSection.appendChild(theStars);
  rSection.appendChild(theComment);

  // Finally, add this section to the page
  htmlEl.appendChild(rSection);
});
