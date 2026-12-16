--- 
title: service_account
hide_title: false
hide_table_of_contents: false
keywords:
  - service_account
  - accessapproval
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the service_account resource in the google accessapproval service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>service_account</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="service_account" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.accessapproval.service_account" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_get_service_account"
    values={[
        { label: 'folders_get_service_account', value: 'folders_get_service_account' },
        { label: 'organizations_get_service_account', value: 'organizations_get_service_account' },
        { label: 'projects_get_service_account', value: 'projects_get_service_account' }
    ]}
>
<TabItem value="folders_get_service_account">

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
    <td>The resource name of the Access Approval service account. Format is one of: * "projects/&#123;project&#125;/serviceAccount" * "folders/&#123;folder&#125;/serviceAccount" * "organizations/&#123;organization&#125;/serviceAccount"</td>
</tr>
<tr>
    <td><CopyableCode code="accountEmail" /></td>
    <td><code>string</code></td>
    <td>Email address of the service account.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_get_service_account">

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
    <td>The resource name of the Access Approval service account. Format is one of: * "projects/&#123;project&#125;/serviceAccount" * "folders/&#123;folder&#125;/serviceAccount" * "organizations/&#123;organization&#125;/serviceAccount"</td>
</tr>
<tr>
    <td><CopyableCode code="accountEmail" /></td>
    <td><code>string</code></td>
    <td>Email address of the service account.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_get_service_account">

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
    <td>The resource name of the Access Approval service account. Format is one of: * "projects/&#123;project&#125;/serviceAccount" * "folders/&#123;folder&#125;/serviceAccount" * "organizations/&#123;organization&#125;/serviceAccount"</td>
</tr>
<tr>
    <td><CopyableCode code="accountEmail" /></td>
    <td><code>string</code></td>
    <td>Email address of the service account.</td>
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
    <td><a href="#folders_get_service_account"><CopyableCode code="folders_get_service_account" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td></td>
    <td>Retrieves the service account that is used by Access Approval to access KMS keys for signing approved approval requests.</td>
</tr>
<tr>
    <td><a href="#organizations_get_service_account"><CopyableCode code="organizations_get_service_account" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Retrieves the service account that is used by Access Approval to access KMS keys for signing approved approval requests.</td>
</tr>
<tr>
    <td><a href="#projects_get_service_account"><CopyableCode code="projects_get_service_account" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td></td>
    <td>Retrieves the service account that is used by Access Approval to access KMS keys for signing approved approval requests.</td>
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
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="folders_get_service_account"
    values={[
        { label: 'folders_get_service_account', value: 'folders_get_service_account' },
        { label: 'organizations_get_service_account', value: 'organizations_get_service_account' },
        { label: 'projects_get_service_account', value: 'projects_get_service_account' }
    ]}
>
<TabItem value="folders_get_service_account">

Retrieves the service account that is used by Access Approval to access KMS keys for signing approved approval requests.

```sql
SELECT
name,
accountEmail
FROM google.accessapproval.service_account
WHERE folders_id = '{{ folders_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_get_service_account">

Retrieves the service account that is used by Access Approval to access KMS keys for signing approved approval requests.

```sql
SELECT
name,
accountEmail
FROM google.accessapproval.service_account
WHERE organizations_id = '{{ organizations_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_get_service_account">

Retrieves the service account that is used by Access Approval to access KMS keys for signing approved approval requests.

```sql
SELECT
name,
accountEmail
FROM google.accessapproval.service_account
WHERE projects_id = '{{ projects_id }}' -- required
;
```
</TabItem>
</Tabs>
