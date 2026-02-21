// Sample posts data
const posts = [
    {
        id: 1,
        name: "Jane Smith",
        avatar: "https://i.pravatar.cc/50?img=1",
        time: "2 hours ago",
        text: "Just finished my morning run! Feeling energized and ready for the day. 🏃‍♀️💪",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        likes: 245,
        comments: 36,
        shares: 12,
        isLiked: false
    },
    {
        id: 2,
        name: "Alice Johnson",
        avatar: "https://i.pravatar.cc/50?img=5",
        time: "5 hours ago",
        text: "Beautiful sunset at the beach today. Nature never fails to amaze me! 🌅",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1173&q=80",
        likes: 189,
        comments: 24,
        shares: 8,
        isLiked: true
    },
    {
        id: 3,
        name: "Bob Williams",
        avatar: "https://i.pravatar.cc/50?img=6",
        time: "1 day ago",
        text: "Just launched my new website! Check it out and let me know what you think. #webdev #coding",
        image: null,
        likes: 312,
        comments: 42,
        shares: 15,
        isLiked: false
    }
];

// DOM Elements
const postsContainer = document.getElementById('posts-container');
const postInput = document.getElementById('post-input');
const navItems = document.querySelectorAll('.nav-item');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    renderPosts();
    setupEventListeners();
});

// Render posts to the feed
function renderPosts() {
    postsContainer.innerHTML = '';
    
    posts.forEach(post => {
        const postElement = createPostElement(post);
        postsContainer.appendChild(postElement);
    });
}

// Create a post element
function createPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';
    postDiv.id = `post-${post.id}`;
    
    const imageHTML = post.image ? 
        `<img src="${post.image}" alt="Post image" class="post-image">` : '';
    
    const likeIcon = post.isLiked ? 'fas fa-thumbs-up' : 'far fa-thumbs-up';
    const likeText = post.isLiked ? 'Liked' : 'Like';
    
    postDiv.innerHTML = `
        <div class="post-header">
            <img src="${post.avatar}" alt="${post.name}">
            <div class="post-info">
                <h4>${post.name}</h4>
                <span>${post.time}</span>
            </div>
        </div>
        <div class="post-content">
            <p class="post-text">${post.text}</p>
            ${imageHTML}
        </div>
        <div class="post-stats">
            <span>${post.likes} likes</span>
            <span>${post.comments} comments</span>
            <span>${post.shares} shares</span>
        </div>
        <div class="post-actions">
            <button class="post-action like" data-post-id="${post.id}">
                <i class="${likeIcon}"></i>
                <span>${likeText}</span>
            </button>
            <button class="post-action comment" data-post-id="${post.id}">
                <i class="far fa-comment"></i>
                <span>Comment</span>
            </button>
            <button class="post-action share" data-post-id="${post.id}">
                <i class="far fa-share-square"></i>
                <span>Share</span>
            </button>
        </div>
    `;
    
    return postDiv;
}

// Setup event listeners
function setupEventListeners() {
    // Post input click event
    postInput.addEventListener('click', function() {
        const postContent = prompt("What's on your mind?");
        if (postContent && postContent.trim() !== '') {
            createNewPost(postContent);
        }
    });
    
    // Navigation items
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const tab = this.getAttribute('data-tab');
            
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // In a real app, you would load different content based on the tab
            alert(`Loading ${tab} content...`);
        });
    });
    
    // Post action buttons (delegated event handling)
    postsContainer.addEventListener('click', function(e) {
        const target = e.target;
        const likeBtn = target.closest('.like');
        const commentBtn = target.closest('.comment');
        const shareBtn = target.closest('.share');
        
        if (likeBtn) {
            const postId = parseInt(likeBtn.getAttribute('data-post-id'));
            toggleLike(postId, likeBtn);
        }
        
        if (commentBtn) {
            const postId = parseInt(commentBtn.getAttribute('data-post-id'));
            addComment(postId);
        }
        
        if (shareBtn) {
            const postId = parseInt(shareBtn.getAttribute('data-post-id'));
            sharePost(postId);
        }
    });
}

// Create a new post
function createNewPost(content) {
    const newPost = {
        id: posts.length + 1,
        name: "John Doe",
        avatar: "https://i.pravatar.cc/50",
        time: "Just now",
        text: content,
        image: null,
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false
    };
    
    posts.unshift(newPost); // Add to beginning of array
    renderPosts();
    
    // Reset input
    postInput.value = '';
}

// Toggle like on a post
function toggleLike(postId, likeButton) {
    const postIndex = posts.findIndex(post => post.id === postId);
    
    if (postIndex !== -1) {
        const post = posts[postIndex];
        const likeIcon = likeButton.querySelector('i');
        const likeText = likeButton.querySelector('span');
        
        if (post.isLiked) {
            post.likes--;
            post.isLiked = false;
            likeIcon.className = 'far fa-thumbs-up';
            likeText.textContent = 'Like';
        } else {
            post.likes++;
            post.isLiked = true;
            likeIcon.className = 'fas fa-thumbs-up';
            likeText.textContent = 'Liked';
        }
        
        // Update likes count in the post stats
        const postElement = document.getElementById(`post-${postId}`);
        const likesSpan = postElement.querySelector('.post-stats span:first-child');
        likesSpan.textContent = `${post.likes} likes`;
    }
}

// Add a comment to a post
function addComment(postId) {
    const comment = prompt("Write a comment:");
    if (comment && comment.trim() !== '') {
        const postIndex = posts.findIndex(post => post.id === postId);
        
        if (postIndex !== -1) {
            posts[postIndex].comments++;
            
            // Update comments count in the post stats
            const postElement = document.getElementById(`post-${postId}`);
            const commentsSpan = postElement.querySelector('.post-stats span:nth-child(2)');
            commentsSpan.textContent = `${posts[postIndex].comments} comments`;
            
            alert("Comment added!");
        }
    }
}

// Share a post
function sharePost(postId) {
    const postIndex = posts.findIndex(post => post.id === postId);
    
    if (postIndex !== -1) {
        posts[postIndex].shares++;
        
        // Update shares count in the post stats
        const postElement = document.getElementById(`post-${postId}`);
        const sharesSpan = postElement.querySelector('.post-stats span:last-child');
        sharesSpan.textContent = `${posts[postIndex].shares} shares`;
        
        alert("Post shared!");
    }
}

// Simulate live notifications
setInterval(() => {
    const notificationIcons = document.querySelectorAll('.fa-bell');
    notificationIcons.forEach(icon => {
        // Add pulsing animation
        icon.style.color = '#1877f2';
        icon.style.transition = 'color 0.5s';
        
        setTimeout(() => {
            icon.style.color = '';
        }, 500);
    });
}, 30000); // Every 30 seconds