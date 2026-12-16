---
layout: workshop
edition: '2026'
section: home
title: 7th ItaCa Workshop
contact: For workshop enquiries, please contact a member of the organising committee.
---
{% assign today = site.time | date: '%Y-%m-%d' %}
{% assign event = site.data.editions | where: 'year', page.edition | first %}
{% if today > event.ends %}
The seventh ItaCa Workshop took place in Aula 101 at the Centro Didattico Morgagni, Università degli Studi di Firenze. Alberto Peruzzi gave the guest talk on the development of category theory in Italy.

{% include workshop/quick-links.html %}
{% else %}
The ItaCa Workshop is an annual meeting organised by [ItaCa]({{ '/' | relative_url }}), the Italian community of category theorists. It brings together researchers working on category theory and its applications.

The [programme]({{ event.path | append: 'programme/' | relative_url }}) runs from the morning of **21 December** to the afternoon of **22 December** in [Aula 101, Centro Didattico Morgagni]({{ event.path | append: 'venue/' | relative_url }}).

Participation is free of charge, but registration is mandatory. Registration is now closed.
{% endif %}
