---
title: ItaCa Mentors
styles: [teaching-intro, mentors]
---
# {{ page.title }}

<div class="teaching-intro mentor-intro">
  <p>Just as Athena, in the guise of Mentor, guided Telemachus, the mentors below are happy to guide students and early-career researchers in their exploration of category theory. Feel free to write to any of them for reading recommendations, pointers to the literature, or whatever other guidance a modern-day Telemachus might need.</p>
  {% include itaca-owl.svg %}
</div>

<ul class="mentor-list" role="list">
  {%- assign mentors = site.data.mentors | sort: "surname" %}
  {%- for mentor in mentors %}
    {%- assign name = mentor.name | append: " " | append: mentor.surname %}
    <li>
      <div>
        <h2>
          {%- if mentor.webpage and mentor.webpage != empty -%}
            <a href="{{ mentor.webpage | strip | escape }}" target="_blank" rel="noopener">{{ name | escape }}</a>
          {%- else -%}
            {{ name | escape }}
          {%- endif -%}
        </h2>
        <p>{{ mentor.topics | escape }}</p>
      </div>
      <a class="mentor-email" href="mailto:{{ mentor.email | escape }}">{{ mentor.email | escape }}</a>
    </li>
  {%- endfor %}
</ul>

Our earlier mentoring programme was the [ItaCa Folk Ensemble](ensemble.html).
{: .page-credits}
