<h2 id="blog-posts">Blog Posts</h2>

<ul style="list-style: none; padding-left: 20px;">
{% for post in site.data.blog_posts.main %}
  <li style="margin-bottom: 0.75rem;">
    <strong><a href="{{ post.url }}" gtag-section="blog-posts" gtag-item="{{ post.url | split: '/' | last }}">{{ post.title | escape }}</a></strong><br>
    <em>Inferact, {{ post.date }}</em>
  </li>
{% endfor %}
</ul>
