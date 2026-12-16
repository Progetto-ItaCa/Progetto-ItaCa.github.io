---
layout: default
styles: [workshop]
title: ItaCa Workshops
workshop_index: true
---
# {{ page.title }}

The first ItaCa Workshop took place in Milan in December 2019. Since 2021 the Italian category theory community has met every December to discuss new work in category theory and its applications.

{% assign editions = site.data.editions | sort: 'year' | reverse %}
<ol class="edition-list">
{% for edition in editions %}
  <li>
    <div>
      <h2><a href="{{ edition.path | relative_url }}">{{ edition.city }} {{ edition.year }}</a></h2>
      <span>{{ edition.number }} ItaCa Workshop · {{ edition.dates }}</span>
    </div>
    <div class="edition-links">
      <a href="{{ edition.path | append: 'programme/' | relative_url }}" aria-label="Programme {{ edition.year }}">Programme</a>
      <a href="{{ edition.path | append: 'speakers/' | relative_url }}" aria-label="Speakers {{ edition.year }}">Speakers</a>
    </div>
  </li>
{% endfor %}
</ol>
