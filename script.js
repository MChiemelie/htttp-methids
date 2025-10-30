const postIDInput = document.getElementById("postIDInput");
const getPostButton = document.getElementById("getPostButton");
const postDiv = document.getElementById("postDiv");

getPostButton.addEventListener("click", async function () {
  const postID = postIDInput.value;
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postID}`
  );
  const data = await response.json();

  const { title, body, userId, id: postId } = data;

  console.log({ title, body, userId, postId });

  postDiv.innerHTML = `<p>User ${userId}, PostId: ${postId}</p>
  					 <h3 style="text-transform: uppercase;">Title: ${title}</h3>
  					<p>Post ${postId}: ${body}</p>`;
});

const getPostsButton = document.getElementById("getPostsButton");
const postsList = document.getElementById("postsList");

getPostsButton.addEventListener("click", async function () {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts`);
  const data = await response.json();

  console.log(data);

  postsList.innerHTML = data.map(function (post) {
    const { title, body, userId, id: postId } = post;
    return `<p>User ${userId}, PostId: ${postId}</p>
  					 <h3 style="text-transform: uppercase;">Title: ${title}</h3>
  					<p>Post ${postId}: ${body}</p>`;
  });
});

const postTitleInput = document.getElementById("postTitle");
const postBodyInput = document.getElementById("postBody");
const userIDInput = document.getElementById("userID");
const postButton = document.getElementById("postButton");
const newPost = document.getElementById("newPost");

postButton.addEventListener("click", async function () {
  const postTitle = postTitleInput.value;
  const postBody = postBodyInput.value;
  const postUserId = userIDInput.value;

  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify({
      title: postTitle,
      body: postBody,
      userId: postUserId,
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });
  const data = await response.json();
  console.log(data);

  const { title, body, userId, id: postId } = data;

  newPost.innerHTML = `<p>User ${userId}, PostId: ${postId}</p>
  					 <h3 style="text-transform: uppercase;">Title: ${title}</h3>
  					<p>Post ${postId}: ${body}</p>`;
});


const putTitleInput = document.getElementById("putTitle");
const putBodyInput = document.getElementById("putBody");
const putuserIDInput = document.getElementById("putUserID");
const putIDInput = document.getElementById("putID");
const putButton = document.getElementById("putButton");
const newPut = document.getElementById("newPut");

putButton.addEventListener("click", async function () {
  const putTitle = putTitleInput.value;
  const putBody = putBodyInput.value;
  const putUserId = putuserIDInput.value;
  const putID = putIDInput.value;

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${putID}`,
    {
      method: "PUT",
      body: JSON.stringify({
        title: putTitle,
        body: putBody,
        userId: putUserId,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    }
  );
  const data = await response.json();
  console.log(data);

  const { title, body, userId, id: putId } = data;

  newPut.innerHTML = `<p>User ${userId}, PostId: ${putId}</p>
  					 <h3 style="text-transform: uppercase;">Title: ${title}</h3>
  					<p>Post ${putId}: ${body}</p>`;
});


const patchTitleInput = document.getElementById("patchTitle");
const patchBodyInput = document.getElementById("patchBody");
const patchuserIDInput = document.getElementById("patchUserID");
const patchIDInput = document.getElementById("patchID");
const patchButton = document.getElementById("patchButton");
const newPatch = document.getElementById("newPatch");

patchButton.addEventListener("click", async function () {
  const patchTitle = patchTitleInput.value;
  const patchID = patchIDInput.value;

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${patchID}`,
    {
      method: "PATCH",
      body: JSON.stringify({
        title: patchTitle,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    }
  );
  const data = await response.json();
  console.log(data);

  const { title, body, userId, id: patchId } = data;

  newPatch.innerHTML = `<p>User ${userId}, PostId: ${patchId}</p>
  					 <h3 style="text-transform: uppercase;">Title: ${title}</h3>
  					<p>Post ${patchId}: ${body}</p>`;
});