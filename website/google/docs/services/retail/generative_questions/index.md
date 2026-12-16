--- 
title: generative_questions
hide_title: false
hide_table_of_contents: false
keywords:
  - generative_questions
  - retail
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the generative_questions resource in the google retail service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>generative_questions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="generative_questions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.retail.generative_questions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_catalogs_generative_questions_list"
    values={[
        { label: 'projects_locations_catalogs_generative_questions_list', value: 'projects_locations_catalogs_generative_questions_list' }
    ]}
>
<TabItem value="projects_locations_catalogs_generative_questions_list">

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
    <td><CopyableCode code="generativeQuestionConfigs" /></td>
    <td><code>array</code></td>
    <td>All the questions for a given catalog.</td>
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
    <td><a href="#projects_locations_catalogs_generative_questions_list"><CopyableCode code="projects_locations_catalogs_generative_questions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns all questions for a given catalog.</td>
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
<tr id="parameter-catalogs_id">
    <td><CopyableCode code="catalogs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: catalogsId)</td>
</tr>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_catalogs_generative_questions_list"
    values={[
        { label: 'projects_locations_catalogs_generative_questions_list', value: 'projects_locations_catalogs_generative_questions_list' }
    ]}
>
<TabItem value="projects_locations_catalogs_generative_questions_list">

Returns all questions for a given catalog.

```sql
SELECT
generativeQuestionConfigs
FROM google.retail.generative_questions
WHERE locations_id = '{{ locations_id }}' -- required
AND catalogs_id = '{{ catalogs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>
