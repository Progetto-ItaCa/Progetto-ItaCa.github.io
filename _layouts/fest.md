---
layout: default
---
{% assign editions = site.fests | sort: 'url' | reverse %}
{% assign latest = editions | first %}
<link rel="stylesheet" href="{{ '/assets/css/fest.css' | relative_url }}">
<script defer src="{{ '/assets/js/fest.js' | relative_url }}"></script>

<div class="fest" id="fest">
  <header class="fest-intro">
    <svg class="fest-bunting" viewBox="0 0 160 66" width="160" height="66" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <path d="M1 0Q80 66 159 0" fill="none" stroke="#351e24" stroke-width="2.1" stroke-linecap="round"/>
      <g fill="#97492c">
        <path d="M-10 0H10L0 23Z" transform="translate(22 15.2) rotate(31)"/>
        <path d="M-10 0H10V22L0 16L-10 22Z" transform="translate(50 28.1) rotate(17)" fill="#351e24"/>
        <path d="M69 32.3Q80 33.6 91 32.3L80 59Z"/>
        <path d="M-10 0H10V22L0 16L-10 22Z" transform="translate(110 28.1) rotate(-17)" fill="#351e24"/>
        <path d="M-10 0H10L0 23Z" transform="translate(138 15.2) rotate(-31)"/>
      </g>
    </svg>

    {% if page.fest_archive %}
      <h1>ItaCa Fest <span>Archive</span></h1>
      <a class="fest-back" href="{{ latest.url | relative_url }}">
        <span aria-hidden="true">←</span> {{ latest.data.first.date | date: "%Y" }} programme
      </a>
    {% else %}
      <div class="fest-heading">
        <h1>ItaCa Fest<span class="fest-sr"> {{ page.data.first.date | date: "%Y" }}</span></h1>
        <details class="fest-years">
          <summary>
            <span class="fest-sr">Choose an edition, current year </span>
            {{ page.data.first.date | date: "%Y" }}
          </summary>
          <nav aria-label="Fest editions">
            {% for edition in editions %}
              <a href="{{ edition.url | relative_url }}"{% if page.url == edition.url %} aria-current="page"{% endif %}>
                {{ edition.data.first.date | date: "%Y" }}
              </a>
            {% endfor %}
          </nav>
        </details>
      </div>
      <p>
        ItaCa Fest is our online seminar series, bringing the ItaCa community together.
        {% if page.zoom and page.zoom != empty %}
          <a class="fest-zoom" href="{{ page.zoom | escape }}" target="_blank" rel="noopener">
            Join on Zoom
            <svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13">
              <path d="M3 13 13 3M4 3h9v9" fill="none" stroke="currentColor" stroke-width="1.5"/>
            </svg>
          </a>
        {% endif %}
      </p>
    {% endif %}
  </header>

  {% if page.fest_archive %}
    {% include fest-archive.html %}
    <nav class="fest-end" aria-label="Fest shortcuts">
      <a href="#fest"><span aria-hidden="true">↑</span> Back to search</a>
      <a class="fest-back" href="{{ latest.url | relative_url }}">{{ latest.data.first.date | date: "%Y" }} programme</a>
    </nav>
  {% else %}
    {% include fest-programme.html %}
  {% endif %}
</div>
