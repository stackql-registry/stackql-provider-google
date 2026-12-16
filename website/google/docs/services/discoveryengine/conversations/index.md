--- 
title: conversations
hide_title: false
hide_table_of_contents: false
keywords:
  - conversations
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the conversations resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>conversations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="conversations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.conversations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_collections_data_stores_conversations_get"
    values={[
        { label: 'projects_locations_collections_data_stores_conversations_get', value: 'projects_locations_collections_data_stores_conversations_get' },
        { label: 'projects_locations_collections_engines_conversations_get', value: 'projects_locations_collections_engines_conversations_get' },
        { label: 'projects_locations_collections_data_stores_conversations_list', value: 'projects_locations_collections_data_stores_conversations_list' },
        { label: 'projects_locations_collections_engines_conversations_list', value: 'projects_locations_collections_engines_conversations_list' },
        { label: 'projects_locations_data_stores_conversations_get', value: 'projects_locations_data_stores_conversations_get' },
        { label: 'projects_locations_data_stores_conversations_list', value: 'projects_locations_data_stores_conversations_list' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_conversations_get">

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
    <td>Immutable. Fully qualified name `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/dataStore/*/conversations/*` or `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/engines/*/conversations/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the conversation finished.</td>
</tr>
<tr>
    <td><CopyableCode code="messages" /></td>
    <td><code>array</code></td>
    <td>Conversation messages.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the conversation started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the Conversation. (STATE_UNSPECIFIED, IN_PROGRESS, COMPLETED)</td>
</tr>
<tr>
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td>A unique identifier for tracking users.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_engines_conversations_get">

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
    <td>Immutable. Fully qualified name `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/dataStore/*/conversations/*` or `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/engines/*/conversations/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the conversation finished.</td>
</tr>
<tr>
    <td><CopyableCode code="messages" /></td>
    <td><code>array</code></td>
    <td>Conversation messages.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the conversation started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the Conversation. (STATE_UNSPECIFIED, IN_PROGRESS, COMPLETED)</td>
</tr>
<tr>
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td>A unique identifier for tracking users.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_data_stores_conversations_list">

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
    <td>Immutable. Fully qualified name `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/dataStore/*/conversations/*` or `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/engines/*/conversations/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the conversation finished.</td>
</tr>
<tr>
    <td><CopyableCode code="messages" /></td>
    <td><code>array</code></td>
    <td>Conversation messages.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the conversation started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the Conversation. (STATE_UNSPECIFIED, IN_PROGRESS, COMPLETED)</td>
</tr>
<tr>
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td>A unique identifier for tracking users.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_engines_conversations_list">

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
    <td>Immutable. Fully qualified name `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/dataStore/*/conversations/*` or `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/engines/*/conversations/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the conversation finished.</td>
</tr>
<tr>
    <td><CopyableCode code="messages" /></td>
    <td><code>array</code></td>
    <td>Conversation messages.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the conversation started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the Conversation. (STATE_UNSPECIFIED, IN_PROGRESS, COMPLETED)</td>
</tr>
<tr>
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td>A unique identifier for tracking users.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_conversations_get">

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
    <td>Immutable. Fully qualified name `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/dataStore/*/conversations/*` or `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/engines/*/conversations/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the conversation finished.</td>
</tr>
<tr>
    <td><CopyableCode code="messages" /></td>
    <td><code>array</code></td>
    <td>Conversation messages.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the conversation started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the Conversation. (STATE_UNSPECIFIED, IN_PROGRESS, COMPLETED)</td>
</tr>
<tr>
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td>A unique identifier for tracking users.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_conversations_list">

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
    <td>Immutable. Fully qualified name `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/dataStore/*/conversations/*` or `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/engines/*/conversations/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the conversation finished.</td>
</tr>
<tr>
    <td><CopyableCode code="messages" /></td>
    <td><code>array</code></td>
    <td>Conversation messages.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the conversation started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the Conversation. (STATE_UNSPECIFIED, IN_PROGRESS, COMPLETED)</td>
</tr>
<tr>
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td>A unique identifier for tracking users.</td>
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
    <td><a href="#projects_locations_collections_data_stores_conversations_get"><CopyableCode code="projects_locations_collections_data_stores_conversations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Conversation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_conversations_get"><CopyableCode code="projects_locations_collections_engines_conversations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Conversation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_conversations_list"><CopyableCode code="projects_locations_collections_data_stores_conversations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all Conversations by their parent DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_conversations_list"><CopyableCode code="projects_locations_collections_engines_conversations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all Conversations by their parent DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_conversations_get"><CopyableCode code="projects_locations_data_stores_conversations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Conversation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_conversations_list"><CopyableCode code="projects_locations_data_stores_conversations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all Conversations by their parent DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_conversations_create"><CopyableCode code="projects_locations_collections_data_stores_conversations_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a Conversation. If the Conversation to create already exists, an ALREADY_EXISTS error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_conversations_create"><CopyableCode code="projects_locations_collections_engines_conversations_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a Conversation. If the Conversation to create already exists, an ALREADY_EXISTS error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_conversations_create"><CopyableCode code="projects_locations_data_stores_conversations_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a Conversation. If the Conversation to create already exists, an ALREADY_EXISTS error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_conversations_patch"><CopyableCode code="projects_locations_collections_data_stores_conversations_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Conversation. Conversation action type cannot be changed. If the Conversation to update does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_conversations_patch"><CopyableCode code="projects_locations_collections_engines_conversations_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Conversation. Conversation action type cannot be changed. If the Conversation to update does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_conversations_patch"><CopyableCode code="projects_locations_data_stores_conversations_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Conversation. Conversation action type cannot be changed. If the Conversation to update does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_conversations_delete"><CopyableCode code="projects_locations_collections_data_stores_conversations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Conversation. If the Conversation to delete does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_conversations_delete"><CopyableCode code="projects_locations_collections_engines_conversations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Conversation. If the Conversation to delete does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_conversations_delete"><CopyableCode code="projects_locations_data_stores_conversations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Conversation. If the Conversation to delete does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_conversations_converse"><CopyableCode code="projects_locations_collections_data_stores_conversations_converse" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-collectionsId"><code>collectionsId</code></a>, <a href="#parameter-dataStoresId"><code>dataStoresId</code></a>, <a href="#parameter-conversationsId"><code>conversationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Converses a conversation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_conversations_converse"><CopyableCode code="projects_locations_collections_engines_conversations_converse" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-collectionsId"><code>collectionsId</code></a>, <a href="#parameter-enginesId"><code>enginesId</code></a>, <a href="#parameter-conversationsId"><code>conversationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Converses a conversation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_conversations_converse"><CopyableCode code="projects_locations_data_stores_conversations_converse" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dataStoresId"><code>dataStoresId</code></a>, <a href="#parameter-conversationsId"><code>conversationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Converses a conversation.</td>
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
<tr id="parameter-collectionsId">
    <td><CopyableCode code="collectionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-collections_id">
    <td><CopyableCode code="collections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: collectionsId)</td>
</tr>
<tr id="parameter-conversationsId">
    <td><CopyableCode code="conversationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-conversations_id">
    <td><CopyableCode code="conversations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: conversationsId)</td>
</tr>
<tr id="parameter-dataStoresId">
    <td><CopyableCode code="dataStoresId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-data_stores_id">
    <td><CopyableCode code="data_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataStoresId)</td>
</tr>
<tr id="parameter-enginesId">
    <td><CopyableCode code="enginesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-engines_id">
    <td><CopyableCode code="engines_id" /></td>
    <td><code>string</code></td>
    <td> (wire: enginesId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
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
    defaultValue="projects_locations_collections_data_stores_conversations_get"
    values={[
        { label: 'projects_locations_collections_data_stores_conversations_get', value: 'projects_locations_collections_data_stores_conversations_get' },
        { label: 'projects_locations_collections_engines_conversations_get', value: 'projects_locations_collections_engines_conversations_get' },
        { label: 'projects_locations_collections_data_stores_conversations_list', value: 'projects_locations_collections_data_stores_conversations_list' },
        { label: 'projects_locations_collections_engines_conversations_list', value: 'projects_locations_collections_engines_conversations_list' },
        { label: 'projects_locations_data_stores_conversations_get', value: 'projects_locations_data_stores_conversations_get' },
        { label: 'projects_locations_data_stores_conversations_list', value: 'projects_locations_data_stores_conversations_list' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_conversations_get">

Gets a Conversation.

```sql
SELECT
name,
endTime,
messages,
startTime,
state,
userPseudoId
FROM google.discoveryengine.conversations
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_conversations_get">

Gets a Conversation.

```sql
SELECT
name,
endTime,
messages,
startTime,
state,
userPseudoId
FROM google.discoveryengine.conversations
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND engines_id = '{{ engines_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_collections_data_stores_conversations_list">

Lists all Conversations by their parent DataStore.

```sql
SELECT
name,
endTime,
messages,
startTime,
state,
userPseudoId
FROM google.discoveryengine.conversations
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_conversations_list">

Lists all Conversations by their parent DataStore.

```sql
SELECT
name,
endTime,
messages,
startTime,
state,
userPseudoId
FROM google.discoveryengine.conversations
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND engines_id = '{{ engines_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_conversations_get">

Gets a Conversation.

```sql
SELECT
name,
endTime,
messages,
startTime,
state,
userPseudoId
FROM google.discoveryengine.conversations
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_conversations_list">

Lists all Conversations by their parent DataStore.

```sql
SELECT
name,
endTime,
messages,
startTime,
state,
userPseudoId
FROM google.discoveryengine.conversations
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_conversations_create"
    values={[
        { label: 'projects_locations_collections_data_stores_conversations_create', value: 'projects_locations_collections_data_stores_conversations_create' },
        { label: 'projects_locations_collections_engines_conversations_create', value: 'projects_locations_collections_engines_conversations_create' },
        { label: 'projects_locations_data_stores_conversations_create', value: 'projects_locations_data_stores_conversations_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_conversations_create">

Creates a Conversation. If the Conversation to create already exists, an ALREADY_EXISTS error is returned.

```sql
INSERT INTO google.discoveryengine.conversations (
data__messages,
data__name,
data__state,
data__userPseudoId,
locations_id,
collections_id,
data_stores_id,
projectsId
)
SELECT 
'{{ messages }}',
'{{ name }}',
'{{ state }}',
'{{ userPseudoId }}',
'{{ locations_id }}',
'{{ collections_id }}',
'{{ data_stores_id }}',
'{{ projectsId }}'
RETURNING
name,
endTime,
messages,
startTime,
state,
userPseudoId
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_conversations_create">

Creates a Conversation. If the Conversation to create already exists, an ALREADY_EXISTS error is returned.

```sql
INSERT INTO google.discoveryengine.conversations (
data__messages,
data__name,
data__state,
data__userPseudoId,
locations_id,
collections_id,
engines_id,
projectsId
)
SELECT 
'{{ messages }}',
'{{ name }}',
'{{ state }}',
'{{ userPseudoId }}',
'{{ locations_id }}',
'{{ collections_id }}',
'{{ engines_id }}',
'{{ projectsId }}'
RETURNING
name,
endTime,
messages,
startTime,
state,
userPseudoId
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_conversations_create">

Creates a Conversation. If the Conversation to create already exists, an ALREADY_EXISTS error is returned.

```sql
INSERT INTO google.discoveryengine.conversations (
data__messages,
data__name,
data__state,
data__userPseudoId,
locations_id,
data_stores_id,
projectsId
)
SELECT 
'{{ messages }}',
'{{ name }}',
'{{ state }}',
'{{ userPseudoId }}',
'{{ locations_id }}',
'{{ data_stores_id }}',
'{{ projectsId }}'
RETURNING
name,
endTime,
messages,
startTime,
state,
userPseudoId
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: conversations
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the conversations resource.
    - name: collections_id
      value: "{{ collections_id }}"
      description: Required parameter for the conversations resource.
    - name: data_stores_id
      value: "{{ data_stores_id }}"
      description: Required parameter for the conversations resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the conversations resource.
    - name: engines_id
      value: "{{ engines_id }}"
      description: Required parameter for the conversations resource.
    - name: messages
      description: |
        Conversation messages.
      value:
        - createTime: "{{ createTime }}"
          reply:
            summary:
              safetyAttributes:
                categories:
                  - "{{ categories }}"
                scores:
                  - {{ scores }}
              summarySkippedReasons:
                - "{{ summarySkippedReasons }}"
              summaryText: "{{ summaryText }}"
              summaryWithMetadata:
                citationMetadata:
                  citations: "{{ citations }}"
                references:
                  - chunkContents: "{{ chunkContents }}"
                    document: "{{ document }}"
                    title: "{{ title }}"
                    uri: "{{ uri }}"
                summary: "{{ summary }}"
          userInput:
            context:
              activeDocument: "{{ activeDocument }}"
              contextDocuments:
                - "{{ contextDocuments }}"
            input: "{{ input }}"
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Fully qualified name \`projects/{project}/locations/global/collections/{collection}/dataStore/*/conversations/*\` or \`projects/{project}/locations/global/collections/{collection}/engines/*/conversations/*\`.
    - name: state
      value: "{{ state }}"
      description: |
        The state of the Conversation.
      valid_values: ['STATE_UNSPECIFIED', 'IN_PROGRESS', 'COMPLETED']
    - name: userPseudoId
      value: "{{ userPseudoId }}"
      description: |
        A unique identifier for tracking users.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_conversations_patch"
    values={[
        { label: 'projects_locations_collections_data_stores_conversations_patch', value: 'projects_locations_collections_data_stores_conversations_patch' },
        { label: 'projects_locations_collections_engines_conversations_patch', value: 'projects_locations_collections_engines_conversations_patch' },
        { label: 'projects_locations_data_stores_conversations_patch', value: 'projects_locations_data_stores_conversations_patch' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_conversations_patch">

Updates a Conversation. Conversation action type cannot be changed. If the Conversation to update does not exist, a NOT_FOUND error is returned.

```sql
UPDATE google.discoveryengine.conversations
SET 
data__messages = '{{ messages }}',
data__name = '{{ name }}',
data__state = '{{ state }}',
data__userPseudoId = '{{ userPseudoId }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
endTime,
messages,
startTime,
state,
userPseudoId;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_conversations_patch">

Updates a Conversation. Conversation action type cannot be changed. If the Conversation to update does not exist, a NOT_FOUND error is returned.

```sql
UPDATE google.discoveryengine.conversations
SET 
data__messages = '{{ messages }}',
data__name = '{{ name }}',
data__state = '{{ state }}',
data__userPseudoId = '{{ userPseudoId }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND engines_id = '{{ engines_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
endTime,
messages,
startTime,
state,
userPseudoId;
```
</TabItem>
<TabItem value="projects_locations_data_stores_conversations_patch">

Updates a Conversation. Conversation action type cannot be changed. If the Conversation to update does not exist, a NOT_FOUND error is returned.

```sql
UPDATE google.discoveryengine.conversations
SET 
data__messages = '{{ messages }}',
data__name = '{{ name }}',
data__state = '{{ state }}',
data__userPseudoId = '{{ userPseudoId }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
endTime,
messages,
startTime,
state,
userPseudoId;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_conversations_delete"
    values={[
        { label: 'projects_locations_collections_data_stores_conversations_delete', value: 'projects_locations_collections_data_stores_conversations_delete' },
        { label: 'projects_locations_collections_engines_conversations_delete', value: 'projects_locations_collections_engines_conversations_delete' },
        { label: 'projects_locations_data_stores_conversations_delete', value: 'projects_locations_data_stores_conversations_delete' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_conversations_delete">

Deletes a Conversation. If the Conversation to delete does not exist, a NOT_FOUND error is returned.

```sql
DELETE FROM google.discoveryengine.conversations
WHERE locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_conversations_delete">

Deletes a Conversation. If the Conversation to delete does not exist, a NOT_FOUND error is returned.

```sql
DELETE FROM google.discoveryengine.conversations
WHERE locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND engines_id = '{{ engines_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_conversations_delete">

Deletes a Conversation. If the Conversation to delete does not exist, a NOT_FOUND error is returned.

```sql
DELETE FROM google.discoveryengine.conversations
WHERE locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_collections_data_stores_conversations_converse"
    values={[
        { label: 'projects_locations_collections_data_stores_conversations_converse', value: 'projects_locations_collections_data_stores_conversations_converse' },
        { label: 'projects_locations_collections_engines_conversations_converse', value: 'projects_locations_collections_engines_conversations_converse' },
        { label: 'projects_locations_data_stores_conversations_converse', value: 'projects_locations_data_stores_conversations_converse' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_conversations_converse">

Converses a conversation.

```sql
EXEC google.discoveryengine.conversations.projects_locations_collections_data_stores_conversations_converse 
@locationsId='{{ locationsId }}' --required, 
@collectionsId='{{ collectionsId }}' --required, 
@dataStoresId='{{ dataStoresId }}' --required, 
@conversationsId='{{ conversationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"boostSpec": "{{ boostSpec }}", 
"conversation": "{{ conversation }}", 
"filter": "{{ filter }}", 
"query": "{{ query }}", 
"safeSearch": {{ safeSearch }}, 
"servingConfig": "{{ servingConfig }}", 
"summarySpec": "{{ summarySpec }}", 
"userLabels": "{{ userLabels }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_conversations_converse">

Converses a conversation.

```sql
EXEC google.discoveryengine.conversations.projects_locations_collections_engines_conversations_converse 
@locationsId='{{ locationsId }}' --required, 
@collectionsId='{{ collectionsId }}' --required, 
@enginesId='{{ enginesId }}' --required, 
@conversationsId='{{ conversationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"boostSpec": "{{ boostSpec }}", 
"conversation": "{{ conversation }}", 
"filter": "{{ filter }}", 
"query": "{{ query }}", 
"safeSearch": {{ safeSearch }}, 
"servingConfig": "{{ servingConfig }}", 
"summarySpec": "{{ summarySpec }}", 
"userLabels": "{{ userLabels }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_conversations_converse">

Converses a conversation.

```sql
EXEC google.discoveryengine.conversations.projects_locations_data_stores_conversations_converse 
@locationsId='{{ locationsId }}' --required, 
@dataStoresId='{{ dataStoresId }}' --required, 
@conversationsId='{{ conversationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"boostSpec": "{{ boostSpec }}", 
"conversation": "{{ conversation }}", 
"filter": "{{ filter }}", 
"query": "{{ query }}", 
"safeSearch": {{ safeSearch }}, 
"servingConfig": "{{ servingConfig }}", 
"summarySpec": "{{ summarySpec }}", 
"userLabels": "{{ userLabels }}"
}'
;
```
</TabItem>
</Tabs>
