--- 
title: plugins_style_guide
hide_title: false
hide_table_of_contents: false
keywords:
  - plugins_style_guide
  - apihub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the plugins_style_guide resource in the google apihub service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>plugins_style_guide</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="plugins_style_guide" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apihub.plugins_style_guide" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_style_guide"
    values={[
        { label: 'get_style_guide', value: 'get_style_guide' }
    ]}
>
<TabItem value="get_style_guide">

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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The name of the style guide. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/plugins/&#123;plugin&#125;/styleGuide`</td>
</tr>
<tr>
    <td><CopyableCode code="contents" /></td>
    <td><code>object</code></td>
    <td>Required. Input only. The contents of the uploaded style guide. (id: GoogleCloudApihubV1StyleGuideContents)</td>
</tr>
<tr>
    <td><CopyableCode code="linter" /></td>
    <td><code>string</code></td>
    <td>Required. Target linter for the style guide. (LINTER_UNSPECIFIED, SPECTRAL, OTHER)</td>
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
    <td><a href="#get_style_guide"><CopyableCode code="get_style_guide" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-plugins_id"><code>plugins_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get the style guide being used for linting.</td>
</tr>
<tr>
    <td><a href="#update_style_guide"><CopyableCode code="update_style_guide" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-plugins_id"><code>plugins_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update the styleGuide to be used for liniting in by API hub.</td>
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
<tr id="parameter-plugins_id">
    <td><CopyableCode code="plugins_id" /></td>
    <td><code>string</code></td>
    <td> (wire: pluginsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_style_guide"
    values={[
        { label: 'get_style_guide', value: 'get_style_guide' }
    ]}
>
<TabItem value="get_style_guide">

Get the style guide being used for linting.

```sql
SELECT
name,
contents,
linter
FROM google.apihub.plugins_style_guide
WHERE locations_id = '{{ locations_id }}' -- required
AND plugins_id = '{{ plugins_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update_style_guide"
    values={[
        { label: 'update_style_guide', value: 'update_style_guide' }
    ]}
>
<TabItem value="update_style_guide">

Update the styleGuide to be used for liniting in by API hub.

```sql
UPDATE google.apihub.plugins_style_guide
SET 
data__contents = '{{ contents }}',
data__linter = '{{ linter }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND plugins_id = '{{ plugins_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
contents,
linter;
```
</TabItem>
</Tabs>
