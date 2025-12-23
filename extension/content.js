function addTweetButtons() {
  // HN stories are rows with the class 'athing'
  const stories = document.querySelectorAll('.athing');

  stories.forEach(story => {
    // 1. Grab the Data
    const titleLine = story.querySelector('.titleline > a');
    if (!titleLine || story.querySelector('.tweet-btn')) return;

    const title = titleLine.innerText;
    const storyUrl = titleLine.href;
    const hnId = story.id;
    const hnLink = `https://news.ycombinator.com/item?id=${hnId}`;

    // 2. Create the Icon/Button
    const tweetBtn = document.createElement('a');
    tweetBtn.innerHTML = ' 🐦'; // Using an emoji for simplicity
    tweetBtn.className = 'tweet-btn';
    tweetBtn.title = 'Share on Twitter';
    tweetBtn.style.cursor = 'pointer';
    tweetBtn.style.textDecoration = 'none';
    tweetBtn.style.fontSize = '12px';

    // 3. Set up the Click Event
    tweetBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const tweetText = `${title}\n\nArticle: ${storyUrl}\n\nDiscussion: ${hnLink}`;
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
      
      window.open(twitterUrl, '_blank');
    });

    // 4. Inject it next to the title
    const titleContainer = story.querySelector('.titleline');
    titleContainer.appendChild(tweetBtn);
  });
}

// Run on load
addTweetButtons();

// HN uses some dynamic loading for "More", so we watch for changes
const observer = new MutationObserver(addTweetButtons);
observer.observe(document.body, { childList: true, subtree: true });
