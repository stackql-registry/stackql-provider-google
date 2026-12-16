--- 
title: supported_languages
hide_title: false
hide_table_of_contents: false
keywords:
  - supported_languages
  - translate
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the supported_languages resource in the google translate service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>supported_languages</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="supported_languages" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.translate.supported_languages" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_get_supported_languages"
    values={[
        { label: 'projects_locations_get_supported_languages', value: 'projects_locations_get_supported_languages' },
        { label: 'projects_get_supported_languages', value: 'projects_get_supported_languages' }
    ]}
>
<TabItem value="projects_locations_get_supported_languages">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="languages" /></td>
    <td><code>array</code></td>
    <td>A list of supported language responses. This list contains an entry for each language the Translation API supports.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_get_supported_languages">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="languages" /></td>
    <td><code>array</code></td>
    <td>A list of supported language responses. This list contains an entry for each language the Translation API supports.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#projects_locations_get_supported_languages"><CopyableCode code="projects_locations_get_supported_languages" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-display_language_code"><code>display_language_code</code></a>, <a href="#parameter-model"><code>model</code></a></td>
    <td>Returns a list of supported languages for translation.</td>
</tr>
<tr>
    <td><a href="#projects_get_supported_languages"><CopyableCode code="projects_get_supported_languages" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-display_language_code"><code>display_language_code</code></a>, <a href="#parameter-model"><code>model</code></a></td>
    <td>Returns a list of supported languages for translation.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-display_language_code">
    <td><CopyableCode code="display_language_code" /></td>
    <td><code>string</code></td>
    <td> (wire: displayLanguageCode)</td>
</tr>
<tr id="parameter-model">
    <td><CopyableCode code="model" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_get_supported_languages"
    values={[
        { label: 'projects_locations_get_supported_languages', value: 'projects_locations_get_supported_languages' },
        { label: 'projects_get_supported_languages', value: 'projects_get_supported_languages' }
    ]}
>
<TabItem value="projects_locations_get_supported_languages">

Returns a list of supported languages for translation.

```sql
SELECT
languages
FROM google.translate.supported_languages
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND display_language_code = '{{ display_language_code }}'
AND model = '{{ model }}'
;
```
</TabItem>
<TabItem value="projects_get_supported_languages">

Returns a list of supported languages for translation.

```sql
SELECT
languages
FROM google.translate.supported_languages
WHERE projectsId = '{{ projectsId }}' -- required
AND display_language_code = '{{ display_language_code }}'
AND model = '{{ model }}'
;
```
</TabItem>
</Tabs>
