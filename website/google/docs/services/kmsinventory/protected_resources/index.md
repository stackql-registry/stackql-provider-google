--- 
title: protected_resources
hide_title: false
hide_table_of_contents: false
keywords:
  - protected_resources
  - kmsinventory
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the protected_resources resource in the google kmsinventory service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>protected_resources</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="protected_resources" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.kmsinventory.protected_resources" /></td></tr>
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
    <td><a href="#organizations_protected_resources_search"><CopyableCode code="organizations_protected_resources_search" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a></td>
    <td><a href="#parameter-cryptoKey"><code>cryptoKey</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-resourceTypes"><code>resourceTypes</code></a></td>
    <td>Returns metadata about the resources protected by the given Cloud KMS CryptoKey in the given Cloud organization/project.</td>
</tr>
<tr>
    <td><a href="#search"><CopyableCode code="search" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-cryptoKey"><code>cryptoKey</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-resourceTypes"><code>resourceTypes</code></a></td>
    <td>Returns metadata about the resources protected by the given Cloud KMS CryptoKey in the given Cloud organization/project.</td>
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
<tr id="parameter-cryptoKey">
    <td><CopyableCode code="cryptoKey" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-pageSize">
    <td><CopyableCode code="pageSize" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-resourceTypes">
    <td><CopyableCode code="resourceTypes" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="organizations_protected_resources_search"
    values={[
        { label: 'organizations_protected_resources_search', value: 'organizations_protected_resources_search' },
        { label: 'search', value: 'search' }
    ]}
>
<TabItem value="organizations_protected_resources_search">

Returns metadata about the resources protected by the given Cloud KMS CryptoKey in the given Cloud organization/project.

```sql
EXEC google.kmsinventory.protected_resources.organizations_protected_resources_search 
@organizationsId='{{ organizationsId }}' --required, 
@cryptoKey='{{ cryptoKey }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}', 
@resourceTypes='{{ resourceTypes }}'
;
```
</TabItem>
<TabItem value="search">

Returns metadata about the resources protected by the given Cloud KMS CryptoKey in the given Cloud organization/project.

```sql
EXEC google.kmsinventory.protected_resources.search 
@projectsId='{{ projectsId }}' --required, 
@cryptoKey='{{ cryptoKey }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}', 
@resourceTypes='{{ resourceTypes }}'
;
```
</TabItem>
</Tabs>
