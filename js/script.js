document.addEventListener('DOMContentLoaded', () => {
  const generateBtn = document.getElementById('generateBtn');
  const topicInput = document.getElementById('topicInput');
  const postContainer = document.getElementById('postContainer');
  const postImage = document.getElementById('postImage');
  const postTitle = document.getElementById('postTitle');
  const postDescription = document.getElementById('postDescription');
  const postTagsSpan = document.getElementById('postTags').querySelector('span');

  async function fetchAIGeneratedContent(topic) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate API success/failure randomly for testing
        if (Math.random() > 0.1) { // 90% success rate for simulation
          resolve({
            imageUrl: `https://via.placeholder.com/500x300.png?text=AI+Image+for+${encodeURIComponent(topic)}`,
            title: `AI Insights: Understanding ${topic}`,
            description: `A deep dive into the world of ${topic}, exploring its core concepts and applications. This content is AI-generated.`,
            tags: ["AI", "ComputerScience", topic, "GeneratedContent"]
          });
        } else {
          reject(new Error(`Simulated API error for topic: ${topic}.`));
        }
      }, 1500); // Simulate 1.5 seconds delay
    });
  }

  async function generatePost() {
    const topic = topicInput.value.trim();

    if (!topic) {
      alert('Please enter a topic before generating.');
      // Optionally, you could add focus back to the input or a small visual cue
      // topicInput.focus();
      // topicInput.style.borderColor = 'red';
      // setTimeout(() => { topicInput.style.borderColor = '#ccc'; }, 2000);
      return;
    }

    generateBtn.disabled = true;
    postContainer.style.display = 'block'; // Ensure container is visible

    // Refined Loading State: Clear previous content and set loading message
    postTitle.textContent = "Generating...";
    postDescription.textContent = ""; // Clear previous description
    postTagsSpan.textContent = "";    // Clear previous tags
    postImage.src = "#";              // Clear previous image (or use a loading spinner URL)
    postImage.alt = "Loading image...";

    try {
      const aiContent = await fetchAIGeneratedContent(topic);

      // Success State: Populate with new content
      postImage.src = aiContent.imageUrl;
      postImage.alt = `Generated image for ${topic}`;
      postTitle.textContent = aiContent.title;
      postDescription.textContent = aiContent.description;
      postTagsSpan.textContent = aiContent.tags.join(', ');

    } catch (error) {
      console.error("Error generating AI content:", error);
      
      // Refined Error Handling
      postTitle.textContent = "Error Generating Content";
      postDescription.textContent = "Sorry, we couldn't generate the post content at this moment. Please try again later.";
      postImage.src = "#"; // Clear image or use a specific error placeholder image
      postImage.alt = "Error loading image";
      postTagsSpan.textContent = ""; // Clear tags on error
      
    } finally {
      generateBtn.disabled = false; // Re-enable button in both success and error cases
    }
  }

  if (generateBtn) {
    generateBtn.addEventListener('click', generatePost);
  } else {
    console.error("Generate button not found!");
  }
});
