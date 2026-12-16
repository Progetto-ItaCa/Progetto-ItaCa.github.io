---
title: The crew running ItaCa
---

<div class="people">
  <link rel="stylesheet" href="{{ '/assets/css/people.css' | relative_url }}">
  <header class="people-intro">
    <div>
      <h1>{{ page.title }}</h1>
      <p>You can <a href="mailto:webmasters.itaca@gmail.com" title="webmasters.itaca@gmail.com">write to us</a>,
      <a href="mailto:progettoitaca+subscribe@googlegroups.com" title="Send a blank email to subscribe">join the mailing list</a>
      or <a href="https://twitter.com/progetto_itaca">follow us on Twitter</a>.</p>
    </div>
    <img src="{{ '/assets/images/itaca-crew.svg' | relative_url }}" alt="" width="300" height="106">
  </header>
  {% assign profiles = site.data.people.profiles %}
  {% for group in site.data.people.groups %}
  <section id="{{ group.id }}" aria-labelledby="{{ group.heading }}">
    <h2 id="{{ group.heading }}">{{ group.title | escape }}</h2>
    <ul class="people-current" role="list">
      {% for key in group.members %}
      {% assign person = profiles[key] %}
      <li>
        {% if person.url %}<a href="{{ person.url | escape }}" target="_blank" rel="noopener">{{ person.name | escape }}</a>{% else %}{{ person.name | escape }}{% endif %}
        {% if key == group.chair %}<small>chair</small>{% endif %}
      </li>
      {% endfor %}
    </ul>
    {% if group.past %}
    <details>
      <summary>{{ group.past_label | default: 'Past members' }}</summary>
      <ul role="list">
        {% for term in group.past %}
        {% assign person = profiles[term.person] %}
        <li>
          {% if person.url %}<a href="{{ person.url | escape }}" target="_blank" rel="noopener">{{ person.name | escape }}</a>{% else %}{{ person.name | escape }}{% endif %}
          <span>{{ term.years }}</span>
        </li>
        {% endfor %}
      </ul>
    </details>
    {% endif %}
  </section>
  {% endfor %}
</div>
