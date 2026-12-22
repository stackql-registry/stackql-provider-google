--- 
title: locations
hide_title: false
hide_table_of_contents: false
keywords:
  - locations
  - datacatalog
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the locations resource in the google datacatalog service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>locations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="locations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.datacatalog.locations" /></td></tr>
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
    <td><a href="#organizations_locations_set_config"><CopyableCode code="organizations_locations_set_config" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a></td>
    <td></td>
    <td>Sets the configuration related to the migration to Dataplex Universal Catalog for an organization or project.</td>
</tr>
<tr>
    <td><a href="#projects_locations_set_config"><CopyableCode code="projects_locations_set_config" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Sets the configuration related to the migration to Dataplex Universal Catalog for an organization or project.</td>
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
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-organizationsId">
    <td><CopyableCode code="organizationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
</tbody>
</table>

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="organizations_locations_set_config"
    values={[
        { label: 'organizations_locations_set_config', value: 'organizations_locations_set_config' },
        { label: 'projects_locations_set_config', value: 'projects_locations_set_config' }
    ]}
>
<TabItem value="organizations_locations_set_config">

Sets the configuration related to the migration to Dataplex Universal Catalog for an organization or project.

```sql
EXEC google.datacatalog.locations.organizations_locations_set_config 
@organizationsId='{{ organizationsId }}' --required, 
@locationsId='{{ locationsId }}' --required 
@@json=
'{
"catalogUiExperience": "{{ catalogUiExperience }}", 
"tagTemplateMigration": "{{ tagTemplateMigration }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_set_config">

Sets the configuration related to the migration to Dataplex Universal Catalog for an organization or project.

```sql
EXEC google.datacatalog.locations.projects_locations_set_config 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"catalogUiExperience": "{{ catalogUiExperience }}", 
"tagTemplateMigration": "{{ tagTemplateMigration }}"
}'
;
```
</TabItem>
</Tabs>
