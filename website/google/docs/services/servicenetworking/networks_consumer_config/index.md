--- 
title: networks_consumer_config
hide_title: false
hide_table_of_contents: false
keywords:
  - networks_consumer_config
  - servicenetworking
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the networks_consumer_config resource in the google servicenetworking service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>networks_consumer_config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="networks_consumer_config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.servicenetworking.networks_consumer_config" /></td></tr>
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
    <td><a href="#update_consumer_config"><CopyableCode code="update_consumer_config" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-networks_id"><code>networks_id</code></a></td>
    <td></td>
    <td>Service producers use this method to update the configuration of their connection including the import/export of custom routes and subnetwork routes with public IP.</td>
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
<tr id="parameter-networks_id">
    <td><CopyableCode code="networks_id" /></td>
    <td><code>string</code></td>
    <td> (wire: networksId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-services_id">
    <td><CopyableCode code="services_id" /></td>
    <td><code>string</code></td>
    <td> (wire: servicesId)</td>
</tr>
</tbody>
</table>

## `UPDATE` examples

<Tabs
    defaultValue="update_consumer_config"
    values={[
        { label: 'update_consumer_config', value: 'update_consumer_config' }
    ]}
>
<TabItem value="update_consumer_config">

Service producers use this method to update the configuration of their connection including the import/export of custom routes and subnetwork routes with public IP.

```sql
UPDATE google.servicenetworking.networks_consumer_config
SET 
data__consumerConfig = '{{ consumerConfig }}'
WHERE 
services_id = '{{ services_id }}' --required
AND projects_id = '{{ projects_id }}' --required
AND networks_id = '{{ networks_id }}' --required
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>
