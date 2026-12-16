--- 
title: schemas_revision
hide_title: false
hide_table_of_contents: false
keywords:
  - schemas_revision
  - pubsub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the schemas_revision resource in the google pubsub service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>schemas_revision</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="schemas_revision" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.pubsub.schemas_revision" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#projects_schemas_delete_revision"><CopyableCode code="projects_schemas_delete_revision" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-schemas_id"><code>schemas_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-revision_id"><code>revision_id</code></a></td>
    <td>Deletes a specific schema revision.</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-schemas_id">
    <td><CopyableCode code="schemas_id" /></td>
    <td><code>string</code></td>
    <td> (wire: schemasId)</td>
</tr>
<tr id="parameter-revision_id">
    <td><CopyableCode code="revision_id" /></td>
    <td><code>string</code></td>
    <td> (wire: revisionId)</td>
</tr>
</tbody>
</table>

## `DELETE` examples

<Tabs
    defaultValue="projects_schemas_delete_revision"
    values={[
        { label: 'projects_schemas_delete_revision', value: 'projects_schemas_delete_revision' }
    ]}
>
<TabItem value="projects_schemas_delete_revision">

Deletes a specific schema revision.

```sql
DELETE FROM google.pubsub.schemas_revision
WHERE schemas_id = '{{ schemas_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND revision_id = '{{ revision_id }}'
;
```
</TabItem>
</Tabs>
