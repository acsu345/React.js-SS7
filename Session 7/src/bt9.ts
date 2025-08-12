
class Comment1 {
    public id: number;
    public userId: number;
    public content: string;
    public replies: Comment1[]; 
    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }

    addReply(reply: Comment1): void {
        this.replies.push(reply);
    }
}
class Post {
    public id: number;
    public userId: number;
    public content: string;
    public likes: number[];     
    public comments: Comment1[];  

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.likes = [];
        this.comments = [];
    }

    addLike(userId: number): void {
    if (this.likes.indexOf(userId) === -1) {
        this.likes.push(userId);
    }
}
    addComment(Comment1: Comment1): void {
        this.comments.push(Comment1);
    }
}
class User {
    public id: number;
    public posts: Post[];
    public followers: User[]; 

    constructor(id: number) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }

    createPost(content: string): void {
        const newPost = new Post(Date.now(), this.id, content);
        this.posts.push(newPost);
        console.log(`User ${this.id} đã tạo bài đăng: "${content}"`);
    }

    Comment1(postId: number, commentContent: string, allUsers: User[]): void {
        for (const user of allUsers) {
            for (const post of user.posts) {
                if (post.id === postId) {
                    const newComment = new Comment1(Date.now(), this.id, commentContent);
                    post.addComment(newComment);
                    console.log(`User ${this.id} đã bình luận: "${commentContent}"`);
                    return;
                }
            }
        }
        console.log(`Không tìm thấy bài đăng với id = ${postId}`);
    }

    follow(user: User): void {
    if (this.followers.indexOf(user) === -1) {
        this.followers.push(user);
        console.log(`User ${this.id} đã theo dõi User ${user.id}`);
    }
}

    likePost(postId: number, allUsers: User[]): void {
        for (const user of allUsers) {
            for (const post of user.posts) {
                if (post.id === postId) {
                    post.addLike(this.id);
                    console.log(`User ${this.id} đã thích bài đăng ${postId}`);
                    return;
                }
            }
        }
        console.log(`Không tìm thấy bài đăng với id = ${postId}`);
    }

    viewFeed(): void {
        console.log(`--- Bảng tin của User ${this.id} ---`);
        for (const followedUser of this.followers) {
            for (const post of followedUser.posts) {
                console.log(`User ${followedUser.id} đăng: "${post.content}"`);
            }
        }
    }
}
const u1 = new User(1);
const u2 = new User(2);
const u3 = new User(3);
const allUsers = [u1, u2, u3];
u1.follow(u2);
u1.follow(u3);
u2.createPost("Hello từ u2");
u3.createPost("Xin chào từ u3");
u1.viewFeed();
const postIdU2 = u2.posts[0].id;
u1.likePost(postIdU2, allUsers);
u3.Comment1(postIdU2, "Chào u2!", allUsers);
console.log(u2.posts[0]);
